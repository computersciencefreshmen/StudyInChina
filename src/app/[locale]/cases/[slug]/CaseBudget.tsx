'use client'

import { useState } from 'react'
import type { IndexedLocale } from '@/i18n/config'
import type { CaseBudgetPlan } from '@/lib/cases/catalog'
import styles from './CaseBudget.module.css'

const copy = {
  en: {
    mbbs: 'Xi’an · annual costs', accounting: 'Jiangsu · year one', reset: 'Reset',
    budget: 'Total budget (CNY)', housing: 'Xi’an campus housing', low: 'Lowest', high: 'Highest',
    confirmed: 'Assume a confirmed tuition discount of CNY', invalid: 'Enter a whole amount in CNY, up to 9 digits.',
    total: 'Estimated cost', short: 'Shortfall', remaining: 'Left over', exact: 'Exact budget',
    limit: 'Available for tuition', tuition: 'Tuition', room: 'Housing', fees: 'Fees & books', living: 'Living costs', award: 'Discount',
    zhejiang: 'Zhejiang tuition', extra: 'Housing costs extra.',
    medical: 'Only Xi’an tuition and housing are included. Allow extra for meals and fees.',
    business: 'This estimate excludes flights and vacation rent. The discount applies to this program only.',
    manual: 'Enter your annual tuition limit manually in AI Match.',
  },
  zh: {
    mbbs: '西安交大 · 年度费用试算', accounting: '江苏大学 · 首年费用试算', reset: '重置',
    budget: '总预算（元）', housing: '西安交大校内住宿（元）', low: '最低', high: '最高',
    confirmed: '模拟已确认获得学费减免（元）', invalid: '请填写不超过 9 位的人民币整数金额。',
    total: '预计支出', short: '预算缺口', remaining: '剩余预算', exact: '收支相抵',
    limit: '可自付学费上限', tuition: '学费', room: '住宿', fees: '杂费和书本', living: '生活费', award: '减免',
    zhejiang: '浙大学费', extra: '住宿另计。',
    medical: '西交仅计学费和住宿，请另留餐费及其他费用。',
    business: '未计机票和假期房租。减免只适用于本项目。',
    manual: '请在 AI 匹配中手动填写每学年能自付的学费上限。',
  },
  ru: {
    mbbs: 'Сиань · расходы за год', accounting: 'Цзянсу · первый год', reset: 'Сбросить',
    budget: 'Весь бюджет (CNY)', housing: 'Общежитие в Сиане', low: 'Минимум', high: 'Максимум',
    confirmed: 'Учесть подтверждённую скидку на обучение (CNY)', invalid: 'Введите целую сумму в юанях, до 9 цифр.',
    total: 'Итого за год', short: 'Не хватает', remaining: 'Остаток', exact: 'Ровно по бюджету',
    limit: 'Доступно на учёбу', tuition: 'Обучение', room: 'Жильё', fees: 'Сборы и книги', living: 'Быт', award: 'Скидка',
    zhejiang: 'Обучение в Чжэцзяне', extra: 'Жильё оплачивается отдельно.',
    medical: 'В Сиане учтены только обучение и жильё. Добавьте расходы на питание и сборы.',
    business: 'Перелёты и жильё на каникулах не учтены. Скидка действует только для этой программы.',
    manual: 'В AI Match вручную укажите, сколько вы можете платить за обучение в год.',
  },
}

export function CaseBudget({ plan, locale }: { plan: CaseBudgetPlan; locale: IndexedLocale }) {
  const t = copy[locale]
  const fmt = new Intl.NumberFormat(locale).format
  const [input, setInput] = useState(String(plan.initial))
  const [highRoom, setHighRoom] = useState(false)
  const [awarded, setAwarded] = useState(false)
  const raw = input.trim()
  const digits = /^\d{1,3}([,\u0020\u00a0\u202f])\d{3}(?:\1\d{3})?$/.test(raw) ? raw.replace(/\D/g, '') : raw
  const valid = /^\d{1,9}$/.test(digits)
  const budget = Number(digits)
  const room = plan.kind === 'mbbs' && highRoom ? plan.highRoom : plan.room
  const extras = plan.kind === 'accounting' ? plan.booksAndFees.amount + plan.living.amount : 0
  const discount = plan.kind === 'accounting' && awarded ? plan.discount.amount : 0
  const reserved = room.amount + extras
  const cost = plan.tuition.amount + reserved - discount
  const balance = budget - cost
  // A program-specific award reduces the bill, never the cash reserved for other costs.
  const tuitionLimit = Math.max(0, budget - reserved)

  function fee(label: string, line: CaseBudgetPlan['tuition']) {
    return <a href={`#cost-fact-${line.fact + 1}`}>{label} {fmt(line.amount)}</a>
  }

  return <section className={styles.planner} aria-labelledby="case-budget-heading" id="case-budget">
    <div className={styles.heading}>
      <h2 id="case-budget-heading">{t[plan.kind]}</h2>
      <button type="button" onClick={() => {
        setInput(String(plan.initial))
        setHighRoom(false)
        setAwarded(false)
      }}>{t.reset}</button>
    </div>
    <div className={styles.controls}>
      <label>{t.budget}
        <input id="case-total-budget" inputMode="numeric" autoComplete="off" value={input}
          aria-invalid={!valid} aria-describedby={valid ? undefined : 'case-budget-error'}
          onChange={event => setInput(event.target.value)} />
      </label>
      {plan.kind === 'mbbs' ? <label>{t.housing}
        <select id="case-room" value={highRoom ? 'high' : 'low'} onChange={event => setHighRoom(event.target.value === 'high')}>
          <option value="low">{fmt(plan.room.amount)} · {t.low}</option>
          <option value="high">{fmt(plan.highRoom.amount)} · {t.high}</option>
        </select>
      </label> : <label className={styles.award}>
        <input id="case-award" type="checkbox" checked={awarded} onChange={event => setAwarded(event.target.checked)} />
        <span>{t.confirmed} {fmt(plan.discount.amount)}</span>
      </label>}
    </div>
    <div className={styles.calculation}>
      {fee(t.tuition, plan.tuition)} + {fee(t.room, room)}
      {plan.kind === 'accounting' && <> + {fee(t.fees, plan.booksAndFees)} + {fee(t.living, plan.living)}
        {awarded && <> − {fee(t.award, plan.discount)}</>}</>}
    </div>
    <div aria-live="polite" aria-atomic="true">
      {valid ? <dl className={styles.figures}>
        <div><dt>{t.total}</dt><dd>{fmt(cost)}</dd></div>
        <div className={balance < 0 ? styles.short : styles.available}>
          <dt>{balance < 0 ? t.short : balance > 0 ? t.remaining : t.exact}</dt><dd>{fmt(Math.abs(balance))}</dd>
        </div>
        <div><dt>{t.limit}</dt><dd>{fmt(tuitionLimit)}</dd></div>
      </dl> : <p className={styles.short} id="case-budget-error">{t.invalid}</p>}
    </div>
    {plan.kind === 'mbbs' && <p className={styles.compare}>{fee(t.zhejiang, plan.zhejiangTuition)} · {t.extra}</p>}
    <p className={styles.help}>{plan.kind === 'mbbs' ? t.medical : t.business} {t.manual}</p>
  </section>
}
