import type { ApplicationCase } from '@/lib/cases/catalog'
import type { IndexedLocale } from './config'
import type { ProgramScope } from '@/lib/cases/program-scope'

export const caseSubjectCopy = {
  en: {
    mbbs: 'Clinical medicine / MBBS', accounting: 'Accounting', computing: 'Computing & cybersecurity',
    limit: 'Filter by program name', broaden: 'Search the full field',
    counts: 'Verified matches / still to check', missing: 'No exact match in the current catalog. Check the university’s own notice.',
  },
  zh: {
    mbbs: '临床医学 / MBBS', accounting: '会计', computing: '计算机与网络安全',
    limit: '按项目名称筛选', broaden: '扩大到整个学科',
    counts: '已核验匹配 / 仍待核实', missing: '当前目录没有完全符合的记录。请回到院校简章核对。',
  },
  ru: {
    mbbs: 'Лечебное дело / MBBS', accounting: 'Бухгалтерский учёт', computing: 'Информатика и кибербезопасность',
    limit: 'Фильтр по названию программы', broaden: 'Искать по всей области',
    counts: 'Проверено / требуют проверки', missing: 'В каталоге нет точного совпадения. Проверьте условия на сайте вуза.',
  },
} as const satisfies Record<IndexedLocale, Record<ProgramScope | 'limit' | 'broaden' | 'counts' | 'missing', string>>

export const caseMatchCopy = {
  en: {
    back: 'Back to example',
    deadlines: 'Search across universities. Check each deadline for your funding route.',
    funding: 'Search across universities. Confirm CSC eligibility and application steps with each university.',
    language: 'Search across universities. Check which language certificates each program accepts.',
    tuition: 'In More filters, check or edit only your annual tuition limit. Allow separately for housing and living costs.',
  },
  zh: {
    back: '返回模拟案例',
    deadlines: '将跨校查找项目。请按自己的资助渠道逐校核对截止日期。',
    funding: '将跨校查找项目。请逐校确认 CSC 申请资格和提交步骤。',
    language: '将跨校查找项目。请逐个确认项目接受哪些语言证明。',
    tuition: '在「更多筛选条件」中核对或修改每学年的学费上限。住宿和生活费请单独预留。',
  },
  ru: {
    back: 'К примеру',
    deadlines: 'Поиск идёт по разным вузам. Уточните в каждом из них сроки для вашего варианта финансирования.',
    funding: 'Поиск идёт по разным вузам. Уточните в каждом из них условия участия и порядок подачи заявки на стипендию CSC.',
    language: 'Поиск идёт по разным вузам. Проверьте, какие языковые сертификаты принимает каждая программа.',
    tuition: 'Проверьте или измените лимит на обучение за год в дополнительных фильтрах. Расходы на жильё и питание учитывайте отдельно.',
  },
} as const satisfies Record<IndexedLocale, Record<'back' | ApplicationCase['topic'], string>>
