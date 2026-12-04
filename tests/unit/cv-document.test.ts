import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { CVReadError, readCVDocumentDetailed, reconstructPdfPageText } from '@/lib/cv-document'

const fixtureDir = join(process.cwd(), 'tests/fixtures/student-cv')

function fileLike(name: string, bytes: Uint8Array) {
  return {
    name,
    size: bytes.byteLength,
    arrayBuffer: async () => new Uint8Array(bytes).buffer,
  }
}

describe('CV document parsing', () => {
  it('reconstructs two-column PDF pages column by column without merging across the gutter', () => {
    const items = [
      { str: 'Education', x: 40, y: 720, width: 60, height: 12, hasEOL: false },
      { str: 'BSc Computer Science', x: 40, y: 700, width: 120, height: 10, hasEOL: false },
      { str: 'Graduated June 2024', x: 40, y: 684, width: 110, height: 10, hasEOL: false },
      { str: 'GPA 3.8 / 4.0', x: 40, y: 668, width: 70, height: 10, hasEOL: false },
      { str: 'Skills', x: 340, y: 720, width: 40, height: 12, hasEOL: false },
      { str: 'Python and TypeScript', x: 340, y: 700, width: 120, height: 10, hasEOL: false },
      { str: 'IELTS 7.0', x: 340, y: 684, width: 55, height: 10, hasEOL: false },
      { str: 'HSK 5 (210)', x: 340, y: 668, width: 65, height: 10, hasEOL: false },
      { str: 'Experience', x: 340, y: 640, width: 65, height: 12, hasEOL: false },
      { str: 'Research Assistant', x: 340, y: 624, width: 100, height: 10, hasEOL: false },
      { str: 'Example Lab', x: 40, y: 640, width: 80, height: 10, hasEOL: false },
      { str: 'Honors Thesis', x: 40, y: 624, width: 85, height: 10, hasEOL: false },
    ]
    const text = reconstructPdfPageText(items, 612)
    const lines = text.split('\n')
    expect(lines.indexOf('Education')).toBeLessThan(lines.indexOf('BSc Computer Science'))
    expect(lines.indexOf('BSc Computer Science')).toBeLessThan(lines.indexOf('Skills'))
    expect(lines.some(line => line.includes('BSc Computer Science') && line.includes('Python'))).toBe(false)
  })

  it('separates wide table cells on the same PDF baseline cleanly', () => {
    const text = reconstructPdfPageText([
      { str: 'B.Eng. Computer Science', x: 40, y: 700, width: 130, height: 10, hasEOL: false },
      { str: '2020-2024', x: 260, y: 700, width: 60, height: 10, hasEOL: false },
    ], 612)
    expect(text).toBe('B.Eng. Computer Science | 2020-2024')
  })

  it('classifies image uploads and legacy Word files with explicit recovery codes', async () => {
    await expect(readCVDocumentDetailed(fileLike('resume.jpg', new Uint8Array([0xff, 0xd8, 0xff]))))
      .rejects.toMatchObject({ code: 'imageOnly' })
    await expect(readCVDocumentDetailed(fileLike('resume.png', new Uint8Array([0x89, 0x50, 0x4e, 0x47]))))
      .rejects.toMatchObject({ code: 'imageOnly' })
    await expect(readCVDocumentDetailed(fileLike('legacy.doc', new Uint8Array([0xd0, 0xcf, 0x11, 0xe0]))))
      .rejects.toMatchObject({ code: 'legacyWord' })
    await expect(readCVDocumentDetailed(fileLike('text.txt', new Uint8Array(256 * 1024))))
      .rejects.toBeInstanceOf(CVReadError)
  })

  it('reads the synthetic text-layer PDF and rejects the image-only PDF with noText', async () => {
    const pdfBytes = new Uint8Array(readFileSync(join(fixtureDir, 'text-layer.pdf')))
    const result = await readCVDocumentDetailed(fileLike('text-layer.pdf', pdfBytes))
    expect(result.format).toBe('pdf')
    expect(result.pages).toBe(1)
    expect(result.scannedPages).toBe(0)
    expect(result.text).toMatch(/bachelor/iu)

    const scanBytes = new Uint8Array(readFileSync(join(fixtureDir, 'image-only.pdf')))
    await expect(readCVDocumentDetailed(fileLike('image-only.pdf', scanBytes)))
      .rejects.toMatchObject({ code: 'noText' })
  })
})
