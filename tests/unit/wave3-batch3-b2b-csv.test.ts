import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const ROOT = process.cwd()
const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

function parseRfc4180Csv(raw: string): string[][] {
  const rows: string[][] = []
  let currentRow: string[] = []
  let currentField = ''
  let inQuotes = false

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i]
    const next = raw[i + 1]

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentField += '"'
        i++
      } else if (ch === '"') {
        inQuotes = false
      } else {
        currentField += ch
      }
      continue
    }

    if (ch === '"') {
      inQuotes = true
    } else if (ch === ',') {
      currentRow.push(currentField)
      currentField = ''
    } else if (ch === '\r' && next === '\n') {
      currentRow.push(currentField)
      rows.push(currentRow)
      currentRow = []
      currentField = ''
      i++
    } else if (ch === '\n') {
      currentRow.push(currentField)
      rows.push(currentRow)
      currentRow = []
      currentField = ''
    } else {
      currentField += ch
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField)
    rows.push(currentRow)
  }

  return rows
}

describe('Wave 3 Batch 3: B2B Verified Agency (100) & University ISO (30) CSVs', () => {
  it('validates docs/growth/source-country-agencies-100.csv has 100 unique domain rows, valid URLs, and formula safety', () => {
    const filePath = path.join(ROOT, 'docs/growth/source-country-agencies-100.csv')
    const raw = fs.readFileSync(filePath, 'utf8')
    expect(raw).not.toMatch(FORBIDDEN_BRANDING)

    const rows = parseRfc4180Csv(raw)
    expect(rows[0]).toEqual([
      'country',
      'agency_name',
      'city',
      'website',
      'contact_email',
      'whatsapp_or_phone',
      'focus_tracks',
      'source_url',
      'last_checked',
    ])

    const dataRows = rows.slice(1)
    expect(dataRows).toHaveLength(100)

    const domains = new Set<string>()
    for (const row of dataRows) {
      expect(row).toHaveLength(9)
      for (const cell of row) {
        expect(cell.trim().length).toBeGreaterThan(0)
        expect(cell).not.toMatch(/^[=+\-@]/)
      }
      const websiteUrl = new URL(row[3])
      expect(websiteUrl.protocol).toMatch(/^https?:$/)
      const sourceUrl = new URL(row[7])
      expect(sourceUrl.protocol).toMatch(/^https?:$/)
      const domain = websiteUrl.hostname.replace(/^www\./, '').toLowerCase()
      expect(domains.has(domain), `Duplicate domain ${domain}`).toBe(false)
      domains.add(domain)
    }
  })

  it('validates docs/growth/china-university-iso-30.csv has 30 unique university ISOs, valid .edu.cn links, and formula safety', () => {
    const filePath = path.join(ROOT, 'docs/growth/china-university-iso-30.csv')
    const raw = fs.readFileSync(filePath, 'utf8')
    expect(raw).not.toMatch(FORBIDDEN_BRANDING)

    const rows = parseRfc4180Csv(raw)
    expect(rows[0]).toEqual([
      'university_name',
      'city',
      'agency_number',
      'iso_office_name',
      'contact_email',
      'english_admissions_url',
      'has_english_admissions_page',
      'intl_student_scale_clue',
      'source_url',
      'last_checked',
    ])

    const dataRows = rows.slice(1)
    expect(dataRows).toHaveLength(30)

    const unis = new Set<string>()
    for (const row of dataRows) {
      expect(row).toHaveLength(10)
      for (const cell of row) {
        expect(cell.trim().length).toBeGreaterThan(0)
        expect(cell).not.toMatch(/^[=+\-@]/)
      }
      expect(row[2]).toMatch(/^\d{5}$/)
      expect(row[4]).toContain('@')
      expect(row[5]).toMatch(/\.edu\.cn/)
      expect(row[6]).toBe('yes')
      expect(unis.has(row[0])).toBe(false)
      unis.add(row[0])
    }
  })
})
