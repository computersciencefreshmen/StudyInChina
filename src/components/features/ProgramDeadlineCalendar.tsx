'use client'

import type { LaunchLocale } from '@/i18n/config'
import { getTodayDate } from '@/lib/data/freshness'
import type { MatchOpportunity } from '@/lib/student-matching'

const label = {
  en: 'Add deadline to calendar',
  zh: '把截止日期加入日历',
  ru: 'Добавить срок в календарь',
  de: 'Frist zum Kalender hinzufügen',
  fr: 'Ajouter la date limite au calendrier',
  es: 'Añadir la fecha límite al calendario',
} satisfies Record<LaunchLocale, string>

function escapeCalendarText(value: string) {
  return value.replaceAll('\\', '\\\\').replaceAll(',', '\\,').replaceAll(';', '\\;').replace(/\r\n|\r|\n/g, '\\n')
}

export function ProgramDeadlineCalendar({ locale, row, evaluatedOn }: {
  locale: LaunchLocale; row: MatchOpportunity; evaluatedOn: string
}) {
  const deadline = row.deadline
  const today = getTodayDate()
  if (!deadline || evaluatedOn !== today || deadline.value < today
    || !/^\d{4}-\d{2}-\d{2}$/.test(deadline.value)) return null

  function download() {
    if (!deadline || getTodayDate() !== evaluatedOn) return
    const title = escapeCalendarText(`${row.name} · ${row.university}`)
    const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')
    const calendar = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Study in China Atlas//Deadlines//EN', 'BEGIN:VEVENT',
      `UID:${encodeURIComponent(row.cycleId)}-deadline@studyinchina.vercel.app`,
      `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${deadline.value.replaceAll('-', '')}`,
      `SUMMARY:${title}`, `URL:${deadline.url}`,
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR', '',
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'study-in-china-deadline.ics'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 5_000)
  }

  return <button className="text-link" type="button" onClick={download}>{label[locale]}</button>
}
