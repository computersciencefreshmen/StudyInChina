import type { LaunchLocale } from '@/i18n/config'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { applicationChecklistCopy } from '@/i18n/application-checklist'
import { matchResultsCopy } from '@/i18n/match-results'
import type { ApplicationChecklist } from '@/lib/application-checklist'
import type { ProgramFitEvaluation } from '@/lib/cv-insights-types'
import { localize } from '@/lib/data/format'
import type { RealityCheckSummary } from '@/lib/data/types'

export type PlaybookCycleExport = {
  cycleId: string
  university: string
  name: string
  round?: string
  closesOn?: string | null
  deadline?: { value: string; url?: string } | null
  tuitionCny?: number | null
  budget?: { value: number } | null
  applicationFeeCny?: number | null
  applicationFee?: { value: number } | null
  officialUrl?: string
  applicationUrl?: string
  verifiedAt?: string
}

export type PlaybookDraftExport = {
  kind: 'personal_statement' | 'study_plan' | 'supervisor_email'
  title: string
  sections: Array<{ heading: string; guidance: string; draftParagraph: string }>
  checklistReminders: string[]
  disclaimer: string
}

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/u

function escapeIcsText(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll(',', '\\,')
    .replaceAll(';', '\\;')
    .replace(/\r\n|\r|\n/gu, '\\n')
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export function isValidIsoCalendarDate(dateStr?: string | null): dateStr is string {
  if (!dateStr || !DATE_PATTERN.test(dateStr)) return false
  const [y, m, d] = dateStr.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d))
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d
}

function nextIsoDay(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d + 1))
  const yyyy = String(dt.getUTCFullYear()).padStart(4, '0')
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0')
  const dd = String(dt.getUTCDate()).padStart(2, '0')
  return `${yyyy}${mm}${dd}`
}

function resolveCycleDeadline(cycle: PlaybookCycleExport): { date: string; url?: string } | null {
  const rawDate = cycle.closesOn ?? cycle.deadline?.value ?? null
  if (!isValidIsoCalendarDate(rawDate)) return null
  return {
    date: rawDate,
    url: cycle.deadline?.url ?? cycle.applicationUrl ?? cycle.officialUrl,
  }
}

export function generatePlaybookIcs(cycles: PlaybookCycleExport[], now = new Date()): string {
  const stamp = now.toISOString().replace(/[-:]|\.\d{3}/gu, '')
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//StudyInChina//Atlas AI Playbook//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ]

  const seen = new Set<string>()
  for (const cycle of cycles) {
    if (seen.has(cycle.cycleId)) continue
    seen.add(cycle.cycleId)
    const resolved = resolveCycleDeadline(cycle)
    if (!resolved) continue

    const summary = escapeIcsText(`${cycle.university} — ${cycle.name}`)
    const sourceUrl = resolved.url ?? cycle.officialUrl ?? ''
    const descriptionParts = [
      `${cycle.university} (${cycle.name})`,
      cycle.round ? `Round: ${cycle.round}` : '',
      sourceUrl ? `Official source: ${sourceUrl}` : '',
    ].filter(Boolean)
    const description = escapeIcsText(descriptionParts.join(' | '))
    const dtStart = resolved.date.replaceAll('-', '')
    const dtEnd = nextIsoDay(resolved.date)

    lines.push(
      'BEGIN:VEVENT',
      `UID:${encodeURIComponent(cycle.cycleId)}-deadline@studyinchina.atlas`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${dtStart}`,
      `DTEND;VALUE=DATE:${dtEnd}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      ...(sourceUrl ? [`URL:${sourceUrl}`] : []),
      'BEGIN:VALARM',
      'TRIGGER:-P30D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeIcsText(`T-30d deadline reminder: ${cycle.university} — ${cycle.name}`)}`,
      'END:VALARM',
      'BEGIN:VALARM',
      'TRIGGER:-P7D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeIcsText(`T-7d deadline reminder: ${cycle.university} — ${cycle.name}`)}`,
      'END:VALARM',
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeIcsText(`T-1d deadline reminder: ${cycle.university} — ${cycle.name}`)}`,
      'END:VALARM',
      'END:VEVENT',
    )
  }

  lines.push('END:VCALENDAR', '')
  return lines.join('\r\n')
}

export function downloadPlaybookIcs(cycles: PlaybookCycleExport[], filename = 'studyinchina-deadlines.ics'): boolean {
  const ics = generatePlaybookIcs(cycles)
  if (!ics.includes('BEGIN:VEVENT') || typeof window === 'undefined') return false
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 5_000)
  return true
}

export function buildPlaybookPrintHtml({
  locale,
  title,
  evaluatedOn,
  cycles,
  checklist,
  checkedItems = {},
  evaluation,
  drafts = [],
  realityCheck,
}: {
  locale: LaunchLocale
  title?: string
  evaluatedOn: string
  cycles: PlaybookCycleExport[]
  checklist?: ApplicationChecklist | null
  checkedItems?: Record<string, boolean>
  evaluation?: ProgramFitEvaluation | null
  drafts?: PlaybookDraftExport[]
  realityCheck?: RealityCheckSummary | null
}): string {
  const c = applicationChecklistCopy(locale)
  const r = matchResultsCopy(locale)
  const bp = getBillingPlaybookCopy(locale)
  const docTitle = title?.trim() || `${bp.playbook.heading} · StudyInChina`

  const timelineRows = cycles.map((row) => {
    const deadline = row.closesOn ?? row.deadline?.value ?? c.notAnnounced
    const tuition = row.tuitionCny ?? row.budget?.value
    const fee = row.applicationFeeCny ?? row.applicationFee?.value
    const sourceHref = row.applicationUrl || row.officialUrl || row.deadline?.url || ''
    return `<tr>
      <td><strong>${escapeHtml(row.university)}</strong><br><small>${escapeHtml(row.name)}${row.round ? ` · ${escapeHtml(row.round)}` : ''}</small></td>
      <td>${escapeHtml(deadline)}</td>
      <td>${fee != null ? `${escapeHtml(String(fee))} CNY` : escapeHtml(c.notAnnounced)}</td>
      <td>${tuition != null ? `${escapeHtml(String(tuition))} CNY` : escapeHtml(c.notAnnounced)}</td>
      <td>${sourceHref ? `<a href="${escapeHtml(sourceHref)}">${escapeHtml(sourceHref)}</a>` : '—'}</td>
    </tr>`
  }).join('\n')

  const sharedChecklistHtml = checklist && checklist.sharedMaterials.length > 0
    ? `<section>
        <h2>${escapeHtml(c.sharedHeading)}</h2>
        <ul>
          ${checklist.sharedMaterials.map((item) => {
            const done = checkedItems[item.category] ? '☑' : '☐'
            const details = item.cycles
              .map(entry => `<li><strong>${escapeHtml(entry.university)}:</strong> ${escapeHtml(entry.clauses.join(' '))}</li>`)
              .join('')
            return `<li><strong>${done} ${escapeHtml(c.categories[item.category])}</strong><ul>${details}</ul></li>`
          }).join('')}
        </ul>
      </section>`
    : ''

  const diffHtml = checklist && checklist.cycles.length >= 2 && checklist.diffMatrix.length > 0
    ? `<section>
        <h2>${escapeHtml(c.diffHeading)}</h2>
        <table>
          <thead>
            <tr>
              <th>${escapeHtml(c.colMaterial)}</th>
              ${checklist.cycles.map(cycle => `<th>${escapeHtml(cycle.university)}<br><small>${escapeHtml(cycle.name)}</small></th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${checklist.diffMatrix.map(row => `<tr>
              <td><strong>${escapeHtml(c.categories[row.category])}</strong></td>
              ${checklist.cycles.map(cycle => {
                const req = row.byCycle[cycle.cycleId]?.required
                return `<td>${req ? `✓ ${escapeHtml(c.required)}` : `— ${escapeHtml(c.notListed)}`}</td>`
              }).join('')}
            </tr>`).join('')}
          </tbody>
        </table>
      </section>`
    : ''

  const evalHtml = evaluation
    ? `<section>
        <h2>${escapeHtml(r.m4FitHeading)}</h2>
        <p><strong>${escapeHtml(r.m4Verdicts[evaluation.fitVerdict])}</strong> — ${escapeHtml(evaluation.headline)}</p>
        ${evaluation.advantages.length ? `<h3>${escapeHtml(r.m4Advantages)}</h3><ul>${evaluation.advantages.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>` : ''}
        ${evaluation.risks.length ? `<h3>${escapeHtml(r.m4Risks)}</h3><ul>${evaluation.risks.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>` : ''}
        ${evaluation.actionPlan.length ? `<h3>${escapeHtml(r.m4ActionPlan)}</h3><ul>${evaluation.actionPlan.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>` : ''}
        ${evaluation.questionsForAdmissions.length ? `<h3>${escapeHtml(r.m4Questions)}</h3><ul>${evaluation.questionsForAdmissions.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>` : ''}
      </section>`
    : ''

  const draftsHtml = drafts.length > 0
    ? `<section>
        <h2>${escapeHtml(bp.playbook.heading)}</h2>
        ${drafts.map(draft => `
          <article class="draft-block">
            <h3>${escapeHtml(draft.title)}</h3>
            ${draft.sections.map(sec => `
              <div class="draft-section">
                <h4>${escapeHtml(sec.heading)}</h4>
                <p class="guidance">${escapeHtml(sec.guidance)}</p>
                <p>${escapeHtml(sec.draftParagraph)}</p>
              </div>
            `).join('')}
            ${draft.checklistReminders.length ? `<ul>${draft.checklistReminders.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}
            <p class="note">${escapeHtml(draft.disclaimer)}</p>
          </article>
        `).join('')}
      </section>`
    : ''

  const realityHtml = realityCheck
    ? `<section class="reality-box">
        <h2>${escapeHtml(bp.realityCheck.badgeLabel)}</h2>
        <p><strong>${escapeHtml(bp.realityCheck.livingCostLabel)}:</strong> ¥${realityCheck.monthlyLivingCostCny.min.toLocaleString('en-US')}–¥${realityCheck.monthlyLivingCostCny.max.toLocaleString('en-US')}/mo — ${escapeHtml(localize(realityCheck.monthlyLivingCostCny.breakdown, locale))}</p>
        <p><strong>${escapeHtml(bp.realityCheck.dormRealityLabel)}:</strong> ${escapeHtml(localize(realityCheck.dormReality.summary, locale))}</p>
        <p><strong>${escapeHtml(bp.realityCheck.watchOutLabel)}:</strong> ${escapeHtml(localize(realityCheck.headlineWatchOut, locale))}</p>
        <p><strong>${escapeHtml(bp.realityCheck.dormWindowLabel)}:</strong> ${escapeHtml(localize(realityCheck.tier2Insights.dormBookingWindow, locale))}</p>
        <p><strong>${escapeHtml(bp.realityCheck.supervisorNormsLabel)}:</strong> ${escapeHtml(localize(realityCheck.tier2Insights.supervisorOutreachNorms, locale))}</p>
        <p><strong>${escapeHtml(bp.realityCheck.scholarshipTrapLabel)}:</strong> ${escapeHtml(localize(realityCheck.tier2Insights.scholarshipRenewalTrap, locale))}</p>
        <p><strong>${escapeHtml(bp.realityCheck.adminBottlenecksLabel)}:</strong> ${escapeHtml(localize(realityCheck.tier2Insights.adminBottlenecks, locale))}</p>
      </section>`
    : ''

  return `<!doctype html>
<html lang="${escapeHtml(locale)}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(docTitle)}</title>
  <style>
    body { font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; color: #10283d; margin: 28px auto; max-width: 900px; padding: 0 20px; line-height: 1.55; }
    header { border-bottom: 2px solid #267768; padding-bottom: 12px; margin-bottom: 20px; }
    h1 { margin: 0 0 4px; font-size: 24px; }
    h2 { margin: 24px 0 10px; font-size: 18px; border-bottom: 1px solid #d7c9b1; padding-bottom: 4px; }
    h3 { margin: 16px 0 6px; font-size: 15px; }
    h4 { margin: 10px 0 4px; font-size: 14px; }
    table { width: 100%; border-collapse: collapse; margin: 10px 0 16px; font-size: 13px; }
    th, td { border: 1px solid #d7c9b1; padding: 8px; text-align: left; vertical-align: top; }
    th { background: #f7f1e5; }
    .draft-block { border: 1px solid #d7c9b1; border-radius: 8px; padding: 12px 16px; margin-bottom: 14px; }
    .guidance { color: #31475a; font-size: 13px; font-style: italic; }
    .reality-box { background: #fff9ec; border: 1px solid #e2be73; border-radius: 8px; padding: 14px 16px; margin-top: 18px; }
    .note { color: #68737a; font-size: 12px; }
    @media print { body { margin: 0; max-width: none; } a { color: #10283d; text-decoration: none; } }
  </style>
</head>
<body>
  <header>
    <p class="note">StudyInChina · Atlas AI · ${escapeHtml(evaluatedOn)}</p>
    <h1>${escapeHtml(docTitle)}</h1>
  </header>
  <section>
    <h2>${escapeHtml(c.timelineHeading)}</h2>
    <table>
      <thead>
        <tr>
          <th>${escapeHtml(c.colProgram)}</th>
          <th>${escapeHtml(c.colDeadline)}</th>
          <th>${escapeHtml(c.colAppFee)}</th>
          <th>${escapeHtml(c.colTuition)}</th>
          <th>${escapeHtml(c.colPortal)}</th>
        </tr>
      </thead>
      <tbody>${timelineRows}</tbody>
    </table>
  </section>
  ${sharedChecklistHtml}
  ${diffHtml}
  ${evalHtml}
  ${draftsHtml}
  ${realityHtml}
</body>
</html>`
}

export function triggerPlaybookPrint(html: string, filename = 'studyinchina-playbook.html'): void {
  if (typeof window === 'undefined') return
  const popup = typeof window.open === 'function' ? window.open('', '_blank', 'noopener,noreferrer') : null
  if (popup) {
    popup.document.open()
    popup.document.write(html)
    popup.document.close()
    popup.focus()
    window.setTimeout(() => {
      try {
        popup.print()
      } catch {
        // Ignore blocked print dialog in headless contexts
      }
    }, 150)
    return
  }

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 5_000)
}
