import type { PDFDocumentProxy } from 'unpdf/pdfjs'
import { CVReadError } from './cv-document'

export type CVOcrProgress = {
  phase: 'loading' | 'recognizing'
  page: number
  totalPages: number
}

export type CVOcrOptions = {
  locale?: string
  signal?: AbortSignal
  onProgress?: (progress: CVOcrProgress) => void
}

export const MAX_OCR_PAGES = 3
const MAX_OCR_IMAGE_DIMENSION = 2_000
const MAX_OCR_PDF_DIMENSION = 1_800
const OCR_PAGE_TIMEOUT_MS = 25_000
const OCR_TOTAL_TIMEOUT_MS = 55_000

const RELAXED_SIMD_PROBE = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 15, 1, 13, 0, 65, 1, 253, 15, 65, 2, 253, 15, 253, 128, 2, 11])
const SIMD_PROBE = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11])

function selectCorePath() {
  try {
    if (typeof WebAssembly !== 'undefined' && typeof WebAssembly.validate === 'function') {
      if (WebAssembly.validate(RELAXED_SIMD_PROBE)) return '/ocr/tesseract-core-relaxedsimd-lstm.js'
      if (WebAssembly.validate(SIMD_PROBE)) return '/ocr/tesseract-core-simd-lstm.js'
    }
  } catch {
    // Fall back to baseline LSTM core below.
  }
  return '/ocr/tesseract-core-lstm.js'
}

export function ocrLanguagesForLocale(locale?: string) {
  return locale === 'zh' ? 'chi_sim+eng' : 'eng'
}

function createWhiteBackedCanvas(width: number, height: number, maxDim: number) {
  const safeW = Math.max(1, width)
  const safeH = Math.max(1, height)
  const scale = Math.min(1, maxDim / Math.max(safeW, safeH))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(safeW * scale))
  canvas.height = Math.max(1, Math.round(safeH * scale))
  const ctx = canvas.getContext('2d', { alpha: false })
  if (!ctx) throw new CVReadError('unreadable')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  return { canvas, ctx, scale }
}

async function decodeImageToCanvas(bytes: Uint8Array, mimeType: string, signal?: AbortSignal) {
  signal?.throwIfAborted()
  const copy = new Uint8Array(bytes.byteLength)
  copy.set(bytes)
  const blob = new Blob([copy], { type: mimeType })

  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(blob)
      try {
        signal?.throwIfAborted()
        const { canvas, ctx } = createWhiteBackedCanvas(bitmap.width, bitmap.height, MAX_OCR_IMAGE_DIMENSION)
        ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
        return canvas
      } finally {
        bitmap.close()
      }
    } catch (error) {
      if (signal?.aborted) throw error
    }
  }

  const url = URL.createObjectURL(blob)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image()
      const cleanup = () => {
        el.onload = null
        el.onerror = null
      }
      el.onload = () => { cleanup(); resolve(el) }
      el.onerror = () => { cleanup(); reject(new CVReadError('imageOnly')) }
      el.src = url
    })
    signal?.throwIfAborted()
    const width = img.naturalWidth || img.width
    const height = img.naturalHeight || img.height
    if (!width || !height) throw new CVReadError('imageOnly')
    const { canvas, ctx } = createWhiteBackedCanvas(width, height, MAX_OCR_IMAGE_DIMENSION)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    return canvas
  } finally {
    URL.revokeObjectURL(url)
  }
}

function releaseCanvas(canvas: HTMLCanvasElement) {
  canvas.width = 0
  canvas.height = 0
}

async function withTimeoutOrAbort<T>(
  work: Promise<T>,
  timeoutMs: number,
  signal?: AbortSignal,
  onCancel?: () => void,
): Promise<T> {
  signal?.throwIfAborted()
  return await new Promise<T>((resolve, reject) => {
    let settled = false
    const finish = (fn: () => void) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      signal?.removeEventListener('abort', handleAbort)
      fn()
    }
    const handleAbort = () => {
      onCancel?.()
      finish(() => reject(signal?.reason ?? new DOMException('Aborted', 'AbortError')))
    }
    const timer = setTimeout(() => {
      onCancel?.()
      finish(() => reject(new CVReadError('unreadable')))
    }, timeoutMs)

    signal?.addEventListener('abort', handleAbort, { once: true })
    work.then(
      value => finish(() => resolve(value)),
      error => finish(() => reject(error)),
    )
  })
}

async function withOcrWorker<T>(
  langs: string,
  signal: AbortSignal | undefined,
  fn: (recognize: (canvas: HTMLCanvasElement, timeoutMs: number) => Promise<string>) => Promise<T>,
): Promise<T> {
  signal?.throwIfAborted()
  const { createWorker, OEM } = await import('tesseract.js')
  signal?.throwIfAborted()

  const workerPromise = createWorker(langs, OEM.LSTM_ONLY, {
    workerPath: '/ocr/worker.min.js',
    corePath: selectCorePath(),
    langPath: '/ocr/lang',
    workerBlobURL: false,
    gzip: true,
    logger: () => undefined,
  })

  const worker = await withTimeoutOrAbort(workerPromise, OCR_TOTAL_TIMEOUT_MS, signal)
  const totalDeadline = Date.now() + OCR_TOTAL_TIMEOUT_MS
  const abortWorker = () => { void worker.terminate().catch(() => undefined) }
  signal?.addEventListener('abort', abortWorker, { once: true })

  try {
    const recognizeCanvas = async (canvas: HTMLCanvasElement, pageTimeoutMs: number) => {
      const remaining = totalDeadline - Date.now()
      if (remaining <= 500) throw new CVReadError('unreadable')
      const budget = Math.min(pageTimeoutMs, remaining)
      const result = await withTimeoutOrAbort(worker.recognize(canvas), budget, signal, abortWorker)
      return result.data.text.trim()
    }
    return await fn(recognizeCanvas)
  } finally {
    signal?.removeEventListener('abort', abortWorker)
    await worker.terminate().catch(() => undefined)
  }
}

/** Runs self-hosted on-device OCR on an uploaded image (JPG, PNG, or WebP). */
export async function recognizeImageBytes(
  bytes: Uint8Array,
  mimeType: string,
  options: CVOcrOptions = {},
): Promise<string> {
  const { locale, signal, onProgress } = options
  onProgress?.({ phase: 'loading', page: 1, totalPages: 1 })
  const canvas = await decodeImageToCanvas(bytes, mimeType, signal)
  try {
    return await withOcrWorker(ocrLanguagesForLocale(locale), signal, async recognizeCanvas => {
      onProgress?.({ phase: 'recognizing', page: 1, totalPages: 1 })
      return await recognizeCanvas(canvas, OCR_PAGE_TIMEOUT_MS)
    })
  } finally {
    releaseCanvas(canvas)
  }
}

/** Renders scanned PDF pages onto bounded canvases and extracts text locally via OCR. */
export async function recognizePdfPages(
  pdf: PDFDocumentProxy,
  pageNumbers: number[],
  options: CVOcrOptions = {},
): Promise<Map<number, string>> {
  const { locale, signal, onProgress } = options
  const targetPages = pageNumbers.slice(0, MAX_OCR_PAGES)
  const results = new Map<number, string>()
  if (!targetPages.length) return results

  onProgress?.({ phase: 'loading', page: 1, totalPages: targetPages.length })
  try {
    const { registerImageDecoders } = await import('unpdf')
    registerImageDecoders()
  } catch {
    // Continue even if optional decoders fail to register.
  }

  return await withOcrWorker(ocrLanguagesForLocale(locale), signal, async recognizeCanvas => {
    for (let i = 0; i < targetPages.length; i++) {
      signal?.throwIfAborted()
      const pageNumber = targetPages[i]!
      onProgress?.({ phase: 'recognizing', page: i + 1, totalPages: targetPages.length })
      const page = await pdf.getPage(pageNumber)
      let canvas: HTMLCanvasElement | null = null
      try {
        const baseViewport = page.getViewport({ scale: 1 })
        const maxSide = Math.max(1, baseViewport.width, baseViewport.height)
        const scale = Math.min(2, MAX_OCR_PDF_DIMENSION / maxSide)
        const viewport = page.getViewport({ scale })
        const created = createWhiteBackedCanvas(viewport.width, viewport.height, MAX_OCR_PDF_DIMENSION)
        canvas = created.canvas
        await page.render({ canvas, viewport }).promise
        signal?.throwIfAborted()
        const text = await recognizeCanvas(canvas, OCR_PAGE_TIMEOUT_MS)
        if (/[\p{L}\p{N}]/u.test(text)) {
          results.set(pageNumber, text)
        }
      } finally {
        if (canvas) releaseCanvas(canvas)
        page.cleanup()
      }
    }
    return results
  })
}
