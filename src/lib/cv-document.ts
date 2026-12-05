const MAX_DOCUMENT_BYTES = 8 * 1024 * 1024
const MAX_TEXT_BYTES = 256 * 1024
const MAX_DOCUMENT_XML = 2 * 1024 * 1024
const MAX_PDF_PAGES = 20
const MAX_TEXT = 160_000
const wordNamespaces = new Set(['http://schemas.openxmlformats.org/wordprocessingml/2006/main', 'http://purl.oclc.org/ooxml/wordprocessingml/main'])
const obsoleteWordText = new Set(['del', 'moveFrom'])
const imageMimeTypes: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
}

export type CVReadErrorCode = 'unsupported' | 'legacyWord' | 'tooLarge' | 'protectedPdf' | 'noText' | 'imageOnly' | 'unreadable'
export class CVReadError extends Error {
  constructor(readonly code: CVReadErrorCode) { super(code) }
}

export type CVReadProgress = {
  phase: 'reading' | 'ocr'
  page?: number
  totalPages?: number
}

export type CVReadOptions = {
  signal?: AbortSignal
  locale?: string
  onProgress?: (progress: CVReadProgress) => void
  enableOcr?: boolean
}

export type CVReadResult = {
  text: string
  format: 'pdf' | 'docx' | 'txt' | 'image'
  pages?: number
  scannedPages?: number
  ocrPages?: number
}

type PositionedItem = { str: string; x: number; y: number; width: number; height: number; hasEOL: boolean }

function joinRowItems(items: PositionedItem[]) {
  const ordered = [...items].sort((a, b) => a.x - b.x)
  let line = ''
  let prevEnd: number | undefined
  let prevHeight = 10
  for (const item of ordered) {
    const text = item.str
    if (!text) continue
    if (prevEnd !== undefined && line && !line.endsWith(' ') && !text.startsWith(' ')) {
      const gap = item.x - prevEnd
      const h = Math.max(8, item.height || prevHeight)
      if (gap > Math.max(24, h * 2.4)) line += ' | '
      else if (gap > Math.max(1.2, h * 0.18)) line += ' '
    }
    line += text
    prevEnd = item.x + Math.max(0, item.width)
    if (item.height > 0) prevHeight = item.height
  }
  return line.trim()
}

function groupIntoLines(items: PositionedItem[]) {
  if (!items.length) return []
  const sorted = [...items].sort((a, b) => b.y - a.y || a.x - b.x)
  const rows: Array<{ y: number; height: number; items: PositionedItem[] }> = []
  for (const item of sorted) {
    const tolerance = Math.max(2.5, Math.min(10, (item.height || 10) * 0.42))
    const current = rows.at(-1)
    if (current && Math.abs(current.y - item.y) <= tolerance) {
      current.items.push(item)
    } else {
      rows.push({ y: item.y, height: item.height || 10, items: [item] })
    }
  }
  return rows.map(row => joinRowItems(row.items)).filter(Boolean)
}

function detectColumnGutter(items: PositionedItem[], pageWidth: number): number | null {
  if (items.length < 12 || pageWidth < 300) return null
  const candidates = [0.36, 0.42, 0.48, 0.5, 0.54, 0.6].map(ratio => pageWidth * ratio)
  let bestGutter: number | null = null
  let bestScore = -1
  for (const gutter of candidates) {
    let left = 0, right = 0, crossing = 0
    const leftYs = new Set<number>()
    const rightYs = new Set<number>()
    for (const item of items) {
      if (!item.str.trim()) continue
      const start = item.x
      const end = item.x + Math.max(0, item.width)
      const band = Math.round(item.y / 8)
      if (end <= gutter - 4) { left++; leftYs.add(band) }
      else if (start >= gutter + 4) { right++; rightYs.add(band) }
      else crossing++
    }
    const total = left + right + crossing
    if (!total || leftYs.size < 4 || rightYs.size < 4) continue
    if (crossing / total > 0.12) continue
    const balance = Math.min(left, right) / Math.max(left, right)
    const score = balance * (1 - crossing / total)
    if (score > bestScore) { bestScore = score; bestGutter = gutter }
  }
  return bestGutter
}

export function reconstructPdfPageText(items: PositionedItem[], pageWidth: number) {
  const clean = items.filter(item => item.str.trim().length > 0)
  if (!clean.length) return ''
  const gutter = detectColumnGutter(clean, pageWidth)
  if (gutter !== null) {
    const header: PositionedItem[] = []
    const left: PositionedItem[] = []
    const right: PositionedItem[] = []
    for (const item of clean) {
      const end = item.x + Math.max(0, item.width)
      if (end <= gutter - 4) left.push(item)
      else if (item.x >= gutter + 4) right.push(item)
      else header.push(item)
    }
    return [...groupIntoLines(header), ...groupIntoLines(left), ...groupIntoLines(right)].join('\n')
  }
  return groupIntoLines(clean).join('\n')
}

async function readPdf(data: Uint8Array, options: CVReadOptions): Promise<{ text: string; pages: number; scannedPages: number; ocrPages: number }> {
  const { signal, locale, onProgress, enableOcr = true } = options
  const { getDocument } = await import('unpdf/pdfjs')
  signal?.throwIfAborted()
  const task = getDocument({ data, useWorkerFetch: false, useWasm: false, disableFontFace: true,
    useSystemFonts: false, isOffscreenCanvasSupported: false, stopAtErrors: true, verbosity: 0 })
  let destruction: Promise<void> | undefined
  const destroy = () => destruction ??= task.destroy()
  const abort = () => { void destroy().catch(() => undefined) }
  signal?.addEventListener('abort', abort, { once: true })
  try {
    const pdf = await task.promise
    if (pdf.numPages > MAX_PDF_PAGES) throw new CVReadError('tooLarge')
    const pageTexts = new Map<number, string>()
    const scannedPageIndices: number[] = []
    let size = 0
    for (let index = 1; index <= pdf.numPages; index++) {
      signal?.throwIfAborted()
      const page = await pdf.getPage(index)
      try {
        const viewport = page.getViewport({ scale: 1 })
        const { items } = await page.getTextContent()
        const positioned: PositionedItem[] = []
        for (const item of items) {
          if (!('str' in item)) continue
          positioned.push({
            str: item.str,
            x: item.transform[4] ?? 0,
            y: item.transform[5] ?? 0,
            width: item.width ?? 0,
            height: item.height || Math.abs(item.transform[3] ?? 0) || 10,
            hasEOL: Boolean(item.hasEOL),
          })
        }
        const text = reconstructPdfPageText(positioned, viewport.width || 612)
        if (!/[\p{L}\p{N}]/u.test(text)) {
          scannedPageIndices.push(index)
        } else {
          size += text.length
          if (size > MAX_TEXT) throw new CVReadError('tooLarge')
          pageTexts.set(index, text)
        }
      } finally { page.cleanup() }
    }

    let ocrPages = 0
    if (scannedPageIndices.length > 0 && canRunBrowserOcr(enableOcr)) {
      try {
        const { recognizePdfPages } = await import('./cv-ocr')
        const recognized = await recognizePdfPages(pdf, scannedPageIndices, {
          locale,
          signal,
          onProgress: progress => onProgress?.({ phase: 'ocr', page: progress.page, totalPages: progress.totalPages }),
        })
        for (const [pageNumber, ocrText] of recognized) {
          size += ocrText.length
          if (size > MAX_TEXT) throw new CVReadError('tooLarge')
          pageTexts.set(pageNumber, ocrText)
          ocrPages++
        }
      } catch (error) {
        signal?.throwIfAborted()
        if (error instanceof CVReadError && error.code === 'tooLarge') throw error
      }
    }

    const orderedPages: string[] = []
    for (let index = 1; index <= pdf.numPages; index++) {
      const pageText = pageTexts.get(index)
      if (pageText) orderedPages.push(pageText)
    }
    const remainingScannedPages = Math.max(0, scannedPageIndices.length - ocrPages)
    return { text: orderedPages.join('\n\n'), pages: pdf.numPages, scannedPages: remainingScannedPages, ocrPages }
  } catch (error) {
    if (error instanceof Error && error.name === 'PasswordException') throw new CVReadError('protectedPdf')
    throw error
  } finally {
    signal?.removeEventListener('abort', abort)
    await destroy()
  }
}

function paragraphText(dom: Document, ns: string, body: Element, paragraph: Element) {
  for (let parent = paragraph.parentElement; parent && parent !== body; parent = parent.parentElement) {
    if (parent.namespaceURI === ns && obsoleteWordText.has(parent.localName)) return ''
  }
  const fragments: string[] = []
  const walker = dom.createTreeWalker(paragraph, NodeFilter.SHOW_ELEMENT, node => {
    const element = node as Element
    if (element.namespaceURI === ns && (element.localName === 'p' || obsoleteWordText.has(element.localName))) return NodeFilter.FILTER_REJECT
    return NodeFilter.FILTER_ACCEPT
  })
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const element = node as Element
    if (element.namespaceURI !== ns) continue
    if (element.localName === 't') fragments.push(element.textContent || '')
    if (element.localName === 'tab') fragments.push(' ')
    if (element.localName === 'br' || element.localName === 'cr') fragments.push('\n')
  }
  return fragments.join('').trim()
}

async function readWord(data: Uint8Array, signal?: AbortSignal) {
  const { unzipSync } = await import('fflate')
  signal?.throwIfAborted()
  const documentXml = unzipSync(data, { filter: entry => {
    if (entry.name !== 'word/document.xml') return false
    if (entry.originalSize > MAX_DOCUMENT_XML) throw new CVReadError('tooLarge')
    return true
  } })['word/document.xml']
  if (!documentXml || documentXml.byteLength > MAX_DOCUMENT_XML) throw new CVReadError('unreadable')
  const xml = new TextDecoder('utf-8', { fatal: true }).decode(documentXml)
  if (/<!DOCTYPE|<!ENTITY/iu.test(xml)) throw new CVReadError('unreadable')
  const dom = new DOMParser().parseFromString(xml, 'application/xml')
  const root = dom.documentElement
  if (root.localName !== 'document' || !root.namespaceURI || !wordNamespaces.has(root.namespaceURI)) throw new CVReadError('unreadable')
  const ns = root.namespaceURI
  const body = root.getElementsByTagNameNS(ns, 'body')[0]
  if (!body) throw new CVReadError('unreadable')

  const lines: string[] = []
  const walkBlock = (container: Element) => {
    for (const child of Array.from(container.children)) {
      if (child.namespaceURI !== ns) continue
      if (obsoleteWordText.has(child.localName)) continue
      if (child.localName === 'p') {
        const text = paragraphText(dom, ns, body, child)
        if (text) lines.push(text)
      } else if (child.localName === 'tbl') {
        for (const row of Array.from(child.children)) {
          if (row.namespaceURI !== ns || row.localName !== 'tr') continue
          const cells = Array.from(row.children).filter(cell => cell.namespaceURI === ns && cell.localName === 'tc')
          const cellLines = cells.map(cell =>
            Array.from(cell.getElementsByTagNameNS(ns, 'p'))
              .map(p => paragraphText(dom, ns, body, p))
              .filter(Boolean)
          )
          const singleLineRow = cellLines.every(items => items.length <= 1)
          if (singleLineRow) {
            const joined = cellLines.flat().filter(Boolean).join(' | ')
            if (joined) lines.push(joined)
          } else {
            for (const items of cellLines) lines.push(...items)
          }
        }
      } else if (child.localName === 'sdt') {
        const content = Array.from(child.children).find(el => el.namespaceURI === ns && el.localName === 'sdtContent')
        if (content) walkBlock(content)
      }
    }
  }
  walkBlock(body)
  return lines.join('\n')
}

function canRunBrowserOcr(enableOcr: boolean) {
  return enableOcr && typeof document !== 'undefined' && typeof Worker !== 'undefined'
}

function normalizeOptions(signalOrOptions?: AbortSignal | CVReadOptions): CVReadOptions {
  if (!signalOrOptions) return {}
  if ('aborted' in signalOrOptions) return { signal: signalOrOptions }
  return signalOrOptions
}

/** Reads local document bytes and runs on-device OCR for images and scanned PDF pages when supported. */
export async function readCVDocumentDetailed(
  file: Pick<File, 'name' | 'size' | 'arrayBuffer'>,
  signalOrOptions?: AbortSignal | CVReadOptions,
): Promise<CVReadResult> {
  const options = normalizeOptions(signalOrOptions)
  const { signal, locale, onProgress, enableOcr = true } = options
  const extension = file.name.split('.').pop()?.toLowerCase()
  if (extension === 'doc') throw new CVReadError('legacyWord')

  const imageMime = extension ? imageMimeTypes[extension] : undefined
  if (imageMime) {
    if (file.size > MAX_DOCUMENT_BYTES) throw new CVReadError('tooLarge')
    if (!canRunBrowserOcr(enableOcr)) throw new CVReadError('imageOnly')
    try {
      signal?.throwIfAborted()
      onProgress?.({ phase: 'ocr', page: 1, totalPages: 1 })
      const bytes = new Uint8Array(await file.arrayBuffer())
      signal?.throwIfAborted()
      const { recognizeImageBytes } = await import('./cv-ocr')
      const text = await recognizeImageBytes(bytes, imageMime, {
        locale,
        signal,
        onProgress: progress => onProgress?.({ phase: 'ocr', page: progress.page, totalPages: progress.totalPages }),
      })
      signal?.throwIfAborted()
      if (text.length > MAX_TEXT) throw new CVReadError('tooLarge')
      if (!/[\p{L}\p{N}]/u.test(text)) throw new CVReadError('imageOnly')
      return { text, format: 'image', pages: 1, scannedPages: 0, ocrPages: 1 }
    } catch (error) {
      signal?.throwIfAborted()
      if (error instanceof CVReadError) throw error
      throw new CVReadError('imageOnly')
    }
  }

  if (!file.name.includes('.') || (extension !== 'txt' && extension !== 'pdf' && extension !== 'docx')) throw new CVReadError('unsupported')
  if (file.size > (extension === 'txt' ? MAX_TEXT_BYTES - 1 : MAX_DOCUMENT_BYTES)) throw new CVReadError('tooLarge')
  try {
    signal?.throwIfAborted()
    onProgress?.({ phase: 'reading' })
    const bytes = new Uint8Array(await file.arrayBuffer())
    signal?.throwIfAborted()
    if (extension === 'pdf') {
      const result = await readPdf(bytes, options)
      signal?.throwIfAborted()
      if (result.text.length > MAX_TEXT) throw new CVReadError('tooLarge')
      if (!/[\p{L}\p{N}]/u.test(result.text)) throw new CVReadError('noText')
      return {
        text: result.text,
        format: 'pdf',
        pages: result.pages,
        scannedPages: result.scannedPages,
        ...(result.ocrPages > 0 ? { ocrPages: result.ocrPages } : {}),
      }
    }
    const text = extension === 'docx' ? await readWord(bytes, signal)
      : new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    signal?.throwIfAborted()
    if (text.length > MAX_TEXT) throw new CVReadError('tooLarge')
    if (!/[\p{L}\p{N}]/u.test(text)) throw new CVReadError('noText')
    return { text, format: extension }
  } catch (error) {
    signal?.throwIfAborted()
    if (error instanceof CVReadError) throw error
    throw new CVReadError('unreadable')
  }
}

/** This reader takes local bytes and returns plain text. */
export async function readCVDocument(
  file: Pick<File, 'name' | 'size' | 'arrayBuffer'>,
  signalOrOptions?: AbortSignal | CVReadOptions,
) {
  return (await readCVDocumentDetailed(file, signalOrOptions)).text
}
