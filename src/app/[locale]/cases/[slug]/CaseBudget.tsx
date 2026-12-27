'use client'

import { useState } from 'react'
import Link from 'next/link'
import { offerTuitionLimit } from '@/lib/cases/tuition-handoff'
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
    computing: 'Annual tuition comparison', tuitionInput: 'Annual tuition limit (CNY)',
    different: 'The application fees are separate. Set aside living costs and housing before you enter a limit.',
    cjluFee: 'CJLU application', npuFee: 'NPU application',
    use: 'Use this tuition limit in AI Match', edit: 'You can edit it before searching. In a new tab, enter the amount manually.',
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
    computing: '两校年学费对比', tuitionInput: '每学年可承担的学费上限（元）',
    different: '两所学校的申请费都另算。输入学费上限前，请先预留生活和住宿费用。',
    cjluFee: '中国计量大学申请费', npuFee: '西工大申请费',
    use: '按这个学费上限去匹配', edit: '提交前可以修改。新标签页需要手动填写金额。',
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
    computing: 'Стоимость обучения за год', tuitionInput: 'Лимит на обучение в год (CNY)',
    different: 'Сборы за заявки оплачиваются отдельно. Сначала отложите деньги на проживание и питание.',
    cjluFee: 'Сбор CJLU', npuFee: 'Сбор NPU',
    use: 'Применить лимит в AI Match', edit: 'Сумму можно изменить до поиска. В новой вкладке введите её вручную.',
  },
}

export function CaseBudget({ plan, locale, casePath, matchHref }: {
  plan: CaseBudgetPlan; locale: IndexedLocale; casePath: string; matchHref: string
}) {
  const t = copy[locale]
  const fmt = new Intl.NumberFormat(locale).format
  const [input, setInput] = useState(String(plan.initial))
  const [highRoom, setHighRoom] = useState(false)
  const [awarded, setAwarded] = useState(false)
  const raw = input.trim()
  const digits = /^\d{1,3}([,\u0020\u00a0\u202f])\d{3}(?:\1\d{3})?$/.test(raw) ? raw.replace(/\D/g, '') : raw
  const valid = /^\d{1,9}$/.test(digits)
  const budget = Number(digits)
  const room = plan.kind === 'computing' ? null : plan.kind === 'mbbs' && highRoom ? plan.highRoom : plan.room
  const extras = plan.kind === 'accounting' ? plan.booksAndFees.amount + plan.living.amount : 0
  const discount = plan.kind === 'accounting' && awarded ? plan.discount.amount : 0
  const reserved = (room?.amount ?? 0) + extras
  const cost = plan.tuition.amount + reserved - discount
  const balance = budget - cost
  // A program-specific award reduces the bill, never the cash reserved for other costs.
  const tuitionLimit = Math.max(0, budget - reserved)

  function fee(label: string, line: CaseBudgetPlan['tuition']) {
    return <a href={`#cost-fact-${line.fact + 1}`}>{label} {fmt(line.amount)}</a>
  }

  function difference(label: string, amount: number) {
    const delta = budget - amount
    return <div className={delta < 0 ? styles.short : styles.available}>
      <dt>{label} · {delta < 0 ? t.short : delta > 0 ? t.remaining : t.exact}</dt><dd>{fmt(Math.abs(delta))}</dd>
    </div>
  }

  return <div className={styles.wrap}>
  <section className={styles.planner} aria-labelledby="case-budget-heading" id="case-budget">
    <div className={styles.heading}>
      <h2 id="case-budget-heading">{t[plan.kind]}</h2>
      <button type="button" onClick={() => {
        setInput(String(plan.initial))
        setHighRoom(false)
        setAwarded(false)
      }}>{t.reset}</button>
    </div>
    <div className={styles.controls}>
      <label>{plan.kind === 'computing' ? t.tuitionInput : t.budget}
        <input id="case-total-budget" inputMode="numeric" autoComplete="off" value={input}
          aria-invalid={!valid} aria-describedby={valid ? undefined : 'case-budget-error'}
          onChange={event => setInput(event.target.value)} />
      </label>
      {plan.kind === 'mbbs' ? <label>{t.housing}
        <select id="case-room" value={highRoom ? 'high' : 'low'} onChange={event => setHighRoom(event.target.value === 'high')}>
          <option value="low">{fmt(plan.room.amount)} · {t.low}</option>
          <option value="high">{fmt(plan.highRoom.amount)} · {t.high}</option>
        </select>
      </label> : plan.kind === 'accounting' ? <label className={styles.award}>
        <input id="case-award" type="checkbox" checked={awarded} onChange={event => setAwarded(event.target.checked)} />
        <span>{t.confirmed} {fmt(plan.discount.amount)}</span>
      </label> : null}
    </div>
    <div className={styles.calculation}>
      {plan.kind === 'computing' ? <>
        {fee('CJLU', plan.tuition)} · {fee('NPU', plan.secondTuition)}
        <br />{fee(t.cjluFee, plan.application)} · {fee(t.npuFee, plan.secondApplication)}
      </> : <>{fee(t.tuition, plan.tuition)} + {room && fee(t.room, room)}</>}
      {plan.kind === 'accounting' && <> + {fee(t.fees, plan.booksAndFees)} + {fee(t.living, plan.living)}
        {awarded && <> − {fee(t.award, plan.discount)}</>}</>}
    </div>
    <div aria-live="polite" aria-atomic="true">
      {valid ? plan.kind === 'computing' ? <dl className={styles.figures}>
        {difference('CJLU', plan.tuition.amount)}
        {difference('NPU', plan.secondTuition.amount)}
        <div><dt>{t.limit}</dt><dd>{fmt(budget)}</dd></div>
      </dl> : <dl className={styles.figures}>
        <div><dt>{t.total}</dt><dd>{fmt(cost)}</dd></div>
        <div className={balance < 0 ? styles.short : styles.available}>
          <dt>{balance < 0 ? t.short : balance > 0 ? t.remaining : t.exact}</dt><dd>{fmt(Math.abs(balance))}</dd>
        </div>
        <div><dt>{t.limit}</dt><dd>{fmt(tuitionLimit)}</dd></div>
      </dl> : <p className={styles.short} id="case-budget-error">{t.invalid}</p>}
    </div>
    {plan.kind === 'mbbs' && <p className={styles.compare}>{fee(t.zhejiang, plan.zhejiangTuition)} · {t.extra}</p>}
    <p className={styles.help}>{plan.kind === 'computing' ? t.different : plan.kind === 'mbbs' ? t.medical : t.business}</p>
  </section>
  {valid && tuitionLimit > 0 && <div className={styles.transfer}>
    <Link href={matchHref} prefetch={false} data-growth-event="case_match_click"
      onNavigate={() => offerTuitionLimit(casePath, tuitionLimit)}>
      {t.use} · {fmt(tuitionLimit)} CNY <span aria-hidden="true">→</span>
    </Link>
    <span className={styles.help}>{t.edit}</span>
  </div>}
  </div>
}
