import { createHash } from 'node:crypto'
import { JSDOM } from 'jsdom'

export const normalizeSourceText = value => (value || '').replace(/\s+/g, ' ').trim()
export const sourceHash = value => createHash('sha256').update(value).digest('hex')

const DEGREE_TOKEN_RE = /(?:ph\.?\s*d\.?|doctorate|doctor(?:['’]s|al)?(?:\s*degree)?|doctor\s+of\s+philosophy|mba|emba|mpa|mph|llm|m\.?\s*(?:sc|eng|ed|a)\.?|master(?:['’]s)?(?:\s*degree)?|mbbs|bds|b\.?\s*(?:sc|eng|ba|ed|pharm)\.?|bachelor(?:['’]s)?(?:\s*degree)?|undergraduate|postgraduate|associate(?:\s*degree)?|non-?\s*degree)/iu
const AWARD_BOUNDARY_STOP_RE = /\s+(?:Duration|Employment\s+Orientation|Career(?:\s+Counseling)?|Future\s+Career|Internship|Curriculum|Other\s+Charges|Teaching\s+aim|Living\s+Expenses|Fees|Accommodation)\b\s*[:：]?/iu
const AWARD_REJECT_RE = /\b(?:or|not|instead|previous|eligible|prerequisite|optional|applicants?)\b|[/／]|\brequire[ds]?\s+(?:a|an|the|to\s+hold|holding)?\s*(?:bachelor|master|doctor(?:ate|al)?|ph\.?\s*d|high\s+school)/iu

const SICAS_LISTING_DEGREE_ID = {
  '1': 'Non-Degree',
  '2': 'Bachelor',
  '3': 'Master',
  '4': 'Doctorate',
}

function canonicalizeDegreeToken(token) {
  const clean = normalizeSourceText(token)
  if (!clean) return null
  if (/^(?:ph\.?\s*d\.?|doctorate|doctor(?:['’]s|al)?(?:\s*degree)?|doctor\s+of\s+philosophy)\b/iu.test(clean)) return 'Doctorate'
  if (/^(?:mba|emba|mpa|mph|llm|m\.?\s*(?:sc|eng|ed|a)\.?|master(?:['’]s)?(?:\s*degree)?|postgraduate)\b/iu.test(clean)) return 'Master'
  if (/^(?:mbbs|bds|b\.?\s*(?:sc|eng|ba|ed|pharm)\.?|bachelor(?:['’]s)?(?:\s*degree)?|undergraduate)\b/iu.test(clean)) return 'Bachelor'
  if (/^associate(?:\s*degree)?\b/iu.test(clean)) return 'Associate'
  if (/^non-?\s*degree\b/iu.test(clean)) return 'Non-Degree'
  return null
}

function detectAllDegreeKinds(text) {
  const kinds = new Set()
  for (const m of (text || '').matchAll(/(?:\b|(?<=awarded|granted|conferred|[:：]))(?:bachelor|undergraduate|mbbs|bds|master|postgraduate|mba|emba|doctor(?:ate|al)?|ph\.?\s*d|associate|non-?\s*degree)(?=\b|degree|program|of|in|[.,;:!?]|$)/giu)) {
    const w = m[0].toLowerCase()
    if (w === 'bachelor' || w === 'undergraduate' || w === 'mbbs' || w === 'bds') kinds.add('Bachelor')
    else if (w === 'master' || w === 'postgraduate' || w === 'mba' || w === 'emba') kinds.add('Master')
    else if (w.startsWith('doctor') || w.startsWith('ph')) kinds.add('Doctorate')
    else if (w === 'associate') kinds.add('Associate')
    else if (w.startsWith('non')) kinds.add('Non-Degree')
  }
  return kinds
}

function matchAwardClause(clauseText) {
  const trimmed = normalizeSourceText(clauseText)
  if (!trimmed) return null
  const directRe = /^(?:a\s+|an\s+|the\s+)?((?:bachelor|master)(?:['’]s)?(?:\s*degree)?|ph\.?\s*d\.?|doctorate|doctor(?:['’]s|al)?(?:\s*degree)?|doctor\s+of\s+philosophy|associate(?:\s*degree)?|mbbs(?:\s*degree)?)(?=\b|of|in|degree|program|by|$|[.,;:!?])/iu
  const leadInRe = /(?:will\s+be\s+(?:awarded|granted|conferred)|(?:be\s+)?(?:awarded|granted|conferred)|(?:obtain|receive|state)\s+(?:a\s+|an\s+|the\s+)?(?:graduation\s+certificate\s+(?:along\s+with|and)\s+(?:a|an|the)\s+)?|degree\s+awarded\s+is\s+(?:a\s+|an\s+|the\s+)?)\s*(?:a\s+|an\s+|the\s+)?((?:bachelor|master)(?:['’]s)?(?:\s*degree)?|ph\.?\s*d\.?|doctorate|doctor(?:['’]s|al)?(?:\s*degree)?|doctor\s+of\s+philosophy|associate(?:\s*degree)?|mbbs(?:\s*degree)?)(?=\b|of|in|degree|program|by|$|[.,;:!?])/iu
  const match = trimmed.match(directRe) || trimmed.match(leadInRe)
  if (!match) return null
  const token = match[1]
  const canonical = canonicalizeDegreeToken(token)
  if (!canonical) return null
  // Extract the literal token that can match inside bodyText/quoteText (for fused words like BachelorDegreeofEngineering, take "Bachelor")
  const literalToken = /^(bachelor|master|doctorate|doctoral|doctor|ph\.?\s*d|associate|mbbs)/iu.exec(token)?.[1] || token
  // Check clause up to sentence end for rejections/conflicting levels
  const sentenceEnd = trimmed.indexOf('.', match.index + match[0].length)
  const clause = sentenceEnd >= 0 ? trimmed.slice(0, sentenceEnd + 1) : trimmed
  if (clause.length > 260) return null
  if (AWARD_REJECT_RE.test(clause)) return null
  const kinds = detectAllDegreeKinds(clause)
  if (kinds.size !== 1) return null
  return { literal: literalToken, canonical, clause }
}

function extractAwardHeadingFromText(text) {
  const norm = normalizeSourceText(text)
  if (!norm) return null
  const headingRe = /(?:degree|diploma)\s*(?:awarded|conferred)\s*[:：]?/giu
  const found = new Map()
  for (const match of norm.matchAll(headingRe)) {
    const start = match.index
    const afterStart = start + match[0].length
    let window = norm.slice(afterStart, afterStart + 340)
    const stopMatch = window.match(AWARD_BOUNDARY_STOP_RE)
    if (stopMatch) window = window.slice(0, stopMatch.index)
    const parsed = matchAwardClause(window)
    if (!parsed) return null
    const trimmedWindow = window.trimStart()
    const leadingSpaces = window.length - trimmedWindow.length
    const quoteEnd = Math.min(norm.length, afterStart + leadingSpaces + parsed.clause.length)
    const quote = normalizeSourceText(norm.slice(start, quoteEnd))
    if (!norm.includes(quote) || !quote.includes(parsed.literal)) return null
    found.set(parsed.canonical, { value: parsed.literal, canonical: parsed.canonical, quote })
  }
  return found.size === 1 ? [...found.values()][0] : null
}

/** Inspect only the present programme's award subsection. A prerequisite
 * degree, a navigation filter, or the duration cannot establish this field. */
export function explicitProgrammeAward(section) {
  if (!section) return null
  const sectionText = normalizeSourceText(section.textContent)
  if (!sectionText) return null
  const exactHeading = /^(?:degree|diploma)\s*(?:awarded|conferred)\s*[:：]?$/iu
  const leadHeading = /^(?:degree|diploma)\s*(?:awarded|conferred)\s*[:：]?\s*(.+)$/iu
  const found = new Map()

  for (const label of section.querySelectorAll('strong,b,h2,h3,h4,p,div,span')) {
    const title = normalizeSourceText(label.textContent)
    if (exactHeading.test(title)) {
      if ([...label.children].some(node => exactHeading.test(normalizeSourceText(node.textContent)))) continue
      let after = label
      while (after.parentElement !== section && exactHeading.test(normalizeSourceText(after.parentElement?.textContent))) after = after.parentElement
      let sibling = after.nextSibling
      while (sibling && !normalizeSourceText(sibling.textContent)) sibling = sibling.nextSibling
      const awardRaw = normalizeSourceText(sibling?.textContent)
      let window = awardRaw
      const stopMatch = window.match(AWARD_BOUNDARY_STOP_RE)
      if (stopMatch) window = window.slice(0, stopMatch.index)
      const parsed = matchAwardClause(window)
      if (!parsed) return null
      const quote = `${title} ${parsed.clause}`
      if (!sectionText.includes(quote)) return null
      found.set(parsed.canonical, { value: parsed.literal, canonical: parsed.canonical, quote })
    } else if (leadHeading.test(title)) {
      if ([...label.children].some(node => leadHeading.test(normalizeSourceText(node.textContent)) || exactHeading.test(normalizeSourceText(node.textContent)))) continue
      const parsedHeading = extractAwardHeadingFromText(title)
      if (!parsedHeading) return null
      if (!sectionText.includes(parsedHeading.quote)) return null
      found.set(parsedHeading.canonical, parsedHeading)
    }
  }
  if (found.size === 1) {
    const [hit] = found.values()
    return { value: hit.value, quote: hit.quote }
  }
  if (found.size > 1) return null

  const fallback = extractAwardHeadingFromText(sectionText)
  return fallback ? { value: fallback.value, quote: fallback.quote } : null
}

export function parseDurationYears(duration) {
  const s = normalizeSourceText(duration)
  if (!s || /\bN\/?A\b/iu.test(s)) return null
  const yr = s.match(/(\d+(?:\.\d+)?)(?:\s*(?:years?\s*)?(?:-|–|—|~|to)\s*(\d+(?:\.\d+)?))?\s*years?\b/iu)
  if (yr) return Number(yr[2] ?? yr[1])
  const sem = s.match(/(\d+(?:\.\d+)?)(?:\s*(?:semesters?\s*)?(?:-|–|—|~|to)\s*(\d+(?:\.\d+)?))?\s*semesters?\b/iu)
  if (sem) return Number(sem[2] ?? sem[1]) * 0.5
  const mo = s.match(/(\d+(?:\.\d+)?)(?:\s*(?:months?\s*)?(?:-|–|—|~|to)\s*(\d+(?:\.\d+)?))?\s*months?\b/iu)
  if (mo) return Number(mo[2] ?? mo[1]) / 12
  const wk = s.match(/(\d+(?:\.\d+)?)(?:\s*(?:weeks?\s*)?(?:-|–|—|~|to)\s*(\d+(?:\.\d+)?))?\s*weeks?\b/iu)
  if (wk) return Number(wk[2] ?? wk[1]) / 52
  return null
}

const PREP_OR_FOUNDATION_NAME_RE = /\b(?:foundation|preparatory|pre-?university|pre-?med(?:ical)?|pre-?master|bridging)\b/iu

function isShortLanguageOrTrainingTitle(name, duration) {
  const years = parseDurationYears(duration)
  const cleanName = normalizeSourceText(name)
  if (years === null || years > 1) return false
  if (/\bnon-?\s*degree\b/iu.test(cleanName) || PREP_OR_FOUNDATION_NAME_RE.test(cleanName)) return true
  return /\b(?:chinese\s+(?:language|training|culture|immersion|intensive|short-?term|summer|winter|business\s+chinese|spoken\s+chinese)|training\s+courses?|language\s+(?:program|course|class)|visiting\s+student|exchange)\b/iu.test(cleanName)
    && !/\b(?:bachelor|master|doctor(?:ate|al)?|ph\.?\s*d|mba|mbbs)\b/iu.test(cleanName)
}

const DEGREE_NEGATION_OR_ALT_RE = /\b(?:cannot|can\s+not|can't|will\s+not|won't|shall\s+not|not\s+(?:be\s+)?(?:awarded|granted|conferred|eligible)|no\s+degree|without\s+(?:a\s+)?degree|instead|optional)\b|\b(?:bachelor|undergraduate|master|postgraduate|doctor(?:ate|al)?|ph\.?\s*d|associate|non-?\s*degree)(?:['’]s)?(?:\s+degree)?\s*(?:or|\/|／|and)\s*(?:a\s+|an\s+)?(?:bachelor|undergraduate|master|postgraduate|doctor(?:ate|al)?|ph\.?\s*d|associate|non-?\s*degree)/iu

function sentenceAround(text, index, matchLength) {
  const before = text.slice(0, index)
  const after = text.slice(index + matchLength)
  const startMatch = before.match(/(?:^|[.。;!\n])\s*([^.。;!\n]*)$/u)
  const endMatch = after.match(/^[^.。;!\n]*(?:[.。;!\n]|$)/u)
  return `${startMatch ? startMatch[1] : before}${text.slice(index, index + matchLength)}${endMatch ? endMatch[0] : after}`.trim()
}

function extractProgramStatement(text, source, name, duration) {
  const norm = normalizeSourceText(text)
  if (!norm) return null
  // Guard against stale degree boilerplate on 1-year Chinese language/training courses
  if (source === 'description' && isShortLanguageOrTrainingTitle(name, duration)) return null

  const found = new Map()
  const patterns = source === 'requirements'
    ? [
        /\bapplicants?\s+(?:for|applying\s+(?:for|to))\s+(?:the\s+|a\s+|an\s+)?(bachelor|master|doctoral|doctorate|ph\.?\s*d\.?|undergraduate|postgraduate|associate|non-?\s*degree)(?:['’]s)?\s*(?:degree\s+)?(?:program|programs|study)?\b/giu,
        /(?:^|[.。;!\n•●]\s*|\d+[.)]\s*)(?:for\s+)?(bachelor|master|doctoral|doctorate|ph\.?\s*d\.?|undergraduate|postgraduate|associate|non-?\s*degree)(?:['’]s)?\s+(?:(?:degree\s+)?program\s+(?:applicants?|candidates?)|(?:program|applicants?|candidates?))\b/giu,
        /\b(?:admitted\s+to\s+(?:do\s+)?|enter\s+(?:the\s+)?)(?:a\s+|an\s+|the\s+)?(bachelor|master|doctoral|doctorate|ph\.?\s*d\.?|undergraduate|postgraduate|associate)(?:['’]s)?\s+(?:degree\s+)?program\b/giu,
      ]
    : [
        /\b(?:this|the)\s+(?:program|major|course|specialty)\s+is\s+(?:a|an)\s+(?:(?:\d+(?:\.\d+)?[- ]year|theoretical\s+and\s+applied|full-?time|part-?time)\s+)*(bachelor|master|doctoral|doctorate|ph\.?\s*d\.?|undergraduate|postgraduate|associate|non-?\s*degree)\b/giu,
        /\bis\s+(?:a|an)\s+(?:(?:\d+(?:\.\d+)?[- ]year|theoretical\s+and\s+applied|full-?time|part-?time)\s+)*(bachelor|master|doctoral|doctorate|ph\.?\s*d\.?|undergraduate|postgraduate|associate|non-?\s*degree)\s+(?:major|program|course|degree)\b/giu,
        /\b(?:diploma\s+and\s+certificate\s+of|certificate\s+of|(?:will\s+be\s+|are\s+)?(?:awarded|granted|conferred)\s+(?:a\s+|an\s+|the\s+)?)(bachelor|master|doctoral|doctorate|ph\.?\s*d\.?|associate)(?:['’]s)?\s+degree\b/giu,
      ]

  for (const re of patterns) {
    for (const m of norm.matchAll(re)) {
      const pre = norm.slice(Math.max(0, m.index - 45), m.index).toLowerCase()
      if (/(?:further\s+study|pursue|prepare\s+for|after\s+graduat|study\s+for)\b/.test(pre)) continue
      const sentence = sentenceAround(norm, m.index, m[0].length)
      if (DEGREE_NEGATION_OR_ALT_RE.test(sentence)) continue
      if (source === 'description' && (AWARD_REJECT_RE.test(sentence) || detectAllDegreeKinds(sentence).size !== 1)) continue
      const canonical = canonicalizeDegreeToken(m[1])
      if (!canonical) continue
      const snippetStart = Math.max(0, m.index - 20)
      const snippetEnd = Math.min(norm.length, m.index + m[0].length + 40)
      found.set(canonical, { degree: canonical, quote: norm.slice(snippetStart, snippetEnd).trim() })
    }
  }
  return found.size === 1 ? [...found.values()][0] : null
}

function extractMatchSnippet(text, match, before = 40, after = 120) {
  const start = Math.max(0, match.index - before)
  const end = Math.min(text.length, match.index + match[0].length + after)
  return text.slice(start, end).trim()
}

function extractPrereqDuration(requirements, duration, name) {
  const req = normalizeSourceText(requirements)
  const years = parseDurationYears(duration)
  const cleanName = normalizeSourceText(name)
  const cleanDuration = normalizeSourceText(duration)

  const masterPrereqMatch = req.match(/\b(?:hold|have|with|possess|obtain(?:ed)?|completed|graduat(?:e|ed)\s+(?:from|with))\s+(?:a\s+|an\s+)?master(?:['’]s)?\s*(?:degree|diploma)?|\bmaster(?:['’]s)?\s*(?:degree\s+)?(?:holders?|graduates?|diploma|certificate|or\s+above|or\s+equivalent)\b/iu)
  const bachelorPrereqMatch = req.match(/\b(?:hold|have|with|possess|obtain(?:ed)?|completed|graduat(?:e|ed)\s+(?:from|with))\s+(?:a\s+|an\s+)?bachelor(?:['’]s)?\s*(?:degree|diploma)?|\bbachelor(?:['’]s)?\s*(?:degree\s+)?(?:holders?|graduates?|diploma|certificate|or\s+above|or\s+equivalent)\b|\bundergraduate\s+(?:diploma|degree|certificate|graduates?)\b/iu)
  const highSchoolPrereqMatch = req.match(/\b(?:senior\s+high\s+school|high\s+school\s+(?:graduates?|graduation|diploma|certificate|degree|education)|secondary\s+school\s+(?:graduates?|diploma)|equivalent\s+to\s+(?:a\s+)?(?:chinese\s+)?high\s+school)\b/iu)

  const prereqKinds = [masterPrereqMatch, bachelorPrereqMatch, highSchoolPrereqMatch].filter(Boolean).length
  const isPrepOrNonDegreeTitle = /\bnon-?\s*degree\b/iu.test(cleanName) || PREP_OR_FOUNDATION_NAME_RE.test(cleanName)

  if (prereqKinds === 1 && !isPrepOrNonDegreeTitle) {
    if (masterPrereqMatch && (years === null || (years >= 2 && years <= 6))) {
      return { degree: 'Doctorate', reason: 'prereq_master_to_doctorate', quote: extractMatchSnippet(req, masterPrereqMatch), selector: '#require > .cards-text' }
    }
    if (bachelorPrereqMatch && years !== null && years >= 1 && years <= 3.5) {
      return { degree: 'Master', reason: 'prereq_bachelor_duration_to_master', quote: `${extractMatchSnippet(req, bachelorPrereqMatch)} | ${cleanDuration}`, selector: '#require > .cards-text, .sc-info .sc-des' }
    }
    if (highSchoolPrereqMatch && years !== null && years >= 4 && years <= 6) {
      return { degree: 'Bachelor', reason: 'prereq_high_school_duration_to_bachelor', quote: `${extractMatchSnippet(req, highSchoolPrereqMatch)} | ${cleanDuration}`, selector: '#require > .cards-text, .sc-info .sc-des' }
    }
  }

  if (isShortLanguageOrTrainingTitle(cleanName, cleanDuration)) {
    return { degree: 'Non-Degree', reason: 'duration_language_training_to_non_degree', quote: `${cleanName} | ${cleanDuration}`, selector: '.sc-info h1.sc-title, .sc-info .sc-des' }
  }
  return null
}

export function extractNameKeyword(name) {
  const clean = normalizeSourceText(name)
  if (!clean) return null
  if (PREP_OR_FOUNDATION_NAME_RE.test(clean)) {
    return null
  }
  const matches = new Set()
  if (/\b(?:ph\.?\s*d\.?|doctorate|doctoral(?:\s*degree)?|doctor\s+of\s+(?:philosophy|medicine|science|engineering|education|laws|arts|management|economics))\b/iu.test(clean)) matches.add('Doctorate')
  if (/\b(?:mba|emba|mpa|mph|llm|master(?:['’]s)?(?:\s+degree)?(?:\s+(?:of|in|program))?)\b/iu.test(clean)
    || /\bm\.\s*(?:sc|eng|ed|a)\.?(?=\b|[^a-z])/iu.test(clean)
    || /\b(?:MSc|MEng|MEd|MA)\b/u.test(clean)) matches.add('Master')
  if (/\b(?:mbbs|bds|bachelor(?:['’]s)?(?:\s+degree)?(?:\s+(?:of|in|program))?)\b/iu.test(clean)
    || /\bb\.\s*(?:sc|eng|ba|ed|pharm|a)\.?(?=\b|[^a-z])/iu.test(clean)
    || /\b(?:BSc|BEng|BBA|BEd|BPharm|BA)\b/u.test(clean)) matches.add('Bachelor')
  if (/\bassociate(?:\s+degree)?\b/iu.test(clean)) matches.add('Associate')
  if (/\bnon-?\s*degree\b/iu.test(clean)) matches.add('Non-Degree')
  if (matches.size !== 1) return null
  const [degree] = matches
  return { degree, quote: clean }
}

/** Deterministic SICAS degree recovery strictly ordered per SPEC.md §3.3.1:
 *  1) explicit fields.degree
 *  2) award heading in description
 *  3) explicit program-level statement in requirements or description
 *  4) unambiguous prerequisite + duration rule
 *  5) unambiguous degree keyword in name
 */
export function recoverSicasDegree(recordOrFields, nameArg) {
  const fields = recordOrFields?.fields ?? recordOrFields ?? {}
  const name = normalizeSourceText(nameArg ?? recordOrFields?.name ?? '')
  const explicit = normalizeSourceText(fields.degree)
  if (explicit && !/^(?:n\/?a|tba|tbd|unknown|not\s+(?:provided|available|announced))$/iu.test(explicit)) {
    return {
      degree: explicit,
      evidenceText: recordOrFields?.fieldEvidence?.degree?.text || explicit,
      selector: recordOrFields?.fieldEvidence?.degree?.selector || '.sidebar-detail .degree',
      reason: 'explicit_degree',
    }
  }

  const award = extractAwardHeadingFromText(fields.description)
  if (award) {
    return {
      degree: award.canonical,
      evidenceText: award.quote,
      selector: '#about-program > .cards-text',
      reason: 'description_award_heading',
    }
  }

  const reqStmt = extractProgramStatement(fields.requirements, 'requirements', name, fields.duration)
  if (reqStmt) {
    return {
      degree: reqStmt.degree,
      evidenceText: reqStmt.quote,
      selector: '#require > .cards-text',
      reason: 'requirements_program_statement',
    }
  }

  const descStmt = extractProgramStatement(fields.description, 'description', name, fields.duration)
  if (descStmt) {
    return {
      degree: descStmt.degree,
      evidenceText: descStmt.quote,
      selector: '#about-program > .cards-text',
      reason: 'description_program_statement',
    }
  }

  const prereqDur = extractPrereqDuration(fields.requirements, fields.duration, name)
  if (prereqDur) {
    return {
      degree: prereqDur.degree,
      evidenceText: prereqDur.quote,
      selector: prereqDur.selector,
      reason: prereqDur.reason,
    }
  }

  const nameHit = extractNameKeyword(name)
  if (nameHit) {
    return {
      degree: nameHit.degree,
      evidenceText: nameHit.quote,
      selector: '.sc-info h1.sc-title',
      reason: 'name_degree_keyword',
    }
  }

  return null
}

/** Only the public programme route is accepted. A legacy sitemap route is
 * upgraded to the /School route observed in the current public UI. Names and
 * admission facts are never taken from these URL slugs. */
export function sicasProgramIdentity(value) {
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.hostname !== 'www.sicas.com.cn' || url.port || url.username || url.password
      || /%2f|%5c|%00/i.test(url.pathname)) return null
    const match = url.pathname.match(/^\/(?:School\/)?(\d+)\/([^/]+)\/(\d+)\/([^/]+)\/?$/i)
    if (!match) return null
    return { schoolSourceId: match[1], programmeSourceId: match[3],
      url: `https://www.sicas.com.cn/School/${match[1]}/${match[2]}/${match[3]}/${match[4]}` }
  } catch { return null }
}

/** JSDOM never executes scripts or loads remote resources in this configuration.
 * Each field is scoped to the current programme; similar-programme cards and
 * account forms cannot supply tuition, dates, names, or requirements. */
export function parseSicasProgram(html, { source, sourceUrl, fetchedAt, rawSha256 = sourceHash(html) }) {
  const identity = sicasProgramIdentity(sourceUrl)
  if (!identity || (source?.sourceId && String(source.sourceId) !== identity.programmeSourceId)
    || (source?.schoolId && source.schoolId !== `sicas-${identity.schoolSourceId}`)) return null
  const dom = new JSDOM(html, { url: identity.url })
  try {
    const document = dom.window.document
    const text = node => normalizeSourceText(node?.textContent)
    const name = text(document.querySelector('.sc-info h1.sc-title'))
    const schoolName = text(document.querySelector('.sc-info .sc-name'))
    if (!name || !schoolName || !document.querySelector('.sidebar-detail > .item')) return null
    const fields = {}, fieldEvidence = {}
    const put = (key, value, selector, quote = value) => {
      if (!value) return
      fields[key] = value
      fieldEvidence[key] = { text: quote, selector, sourceUrl: identity.url, evidenceHash: rawSha256, fetchedAt }
    }
    const labels = { 'degree': 'degree', 'start date': 'startDate', 'application fee': 'applicationFee', 'service fee': 'providerServiceFee',
      'application deadline': 'deadline', 'teaching language': 'language' }
    const tuition = []
    let precedingLabel = ''
    for (const item of document.querySelectorAll('.sidebar-detail > .item')) {
      const label = text(item.querySelector(':scope > .name')).toLowerCase()
      const value = text(item.querySelector(':scope > .des'))
      const position = [...item.parentElement.children].indexOf(item) + 1
      const selector = `.sidebar-detail > .item:nth-child(${position}) > .des`
      if (label) precedingLabel = label
      if (!value) continue
      if (labels[label]) put(labels[label], value, selector, text(item))
      if (label === 'tuition fee' || (!label && precedingLabel === 'tuition fee')) tuition.push({ value, quote: text(item), selector })
    }
    if (tuition.length) {
      // Prefer a displayed CNY amount; never convert the provider's USD amount.
      const selected = tuition.find(row => /CNY|RMB|￥|¥/.test(row.value)) || tuition[0]
      put('tuition', selected.value, selected.selector, selected.quote)
    }
    const description = text(document.querySelector('.sc-info .sc-des'))
    const duration = description.match(/\bis a\s+(.+?)\s+long program\b/i)?.[1]
    if (duration) put('duration', duration, '.sc-info .sc-des', description)
    for (const [id, field] of [['require', 'requirements'], ['materials', 'materials'], ['about-program', 'description'], ['fees', 'fees']]) {
      const value = text(document.querySelector(`#${id} > .cards-text`))
      put(field, value, `#${id} > .cards-text`)
    }
    // Duration and programme names do not establish degree. A later listing
    // hydration step may supply it with its own exact-ID receipt and evidence.
    const explicitDegree = text(document.querySelector('.sc-info .degree, .sidebar-detail .degree'))
    if (explicitDegree) put('degree', explicitDegree, '.sc-info .degree, .sidebar-detail .degree')
    if (!fields.degree) {
      const award = explicitProgrammeAward(document.querySelector('#about-program > .cards-text'))
      if (award) put('degree', award.value, '#about-program > .cards-text', award.quote)
    }
    const bodyText = text(document.body)
    for (const [field, value] of Object.entries(fields)) {
      if (!bodyText.includes(value) || !fieldEvidence[field].text.includes(value)) throw new Error(`Unbound SICAS field: ${field}`)
    }
    return {
      id: `sicas-${identity.programmeSourceId}`, provider: 'SICAS', sourceId: identity.programmeSourceId,
      schoolId: `sicas-${identity.schoolSourceId}`, schoolName, name, sourceUrl: identity.url, fetchedAt,
      status: 'extracted', official: false, admissionYear: null, evidenceHash: rawSha256,
      fields, fieldEvidence,
      displayedDates: ['startDate', 'deadline'].flatMap(field => fields[field]
        ? [{ field, display: fields[field], literalYears: [...new Set(fields[field].match(/\b(?:19|20)\d{2}\b/g) || [])] }] : []),
    }
  } finally { dom.window.close() }
}

/** Listing classification is only a separate source observation. Consumers must
 * join this by the exact programme ID and retain the listing receipt hash. */
export function parseSicasListing(html, { sourceUrl, fetchedAt, rawSha256 = sourceHash(html), degreeDisplay } = {}) {
  const dom = new JSDOM(html, { url: sourceUrl })
  try {
    let degreeId = null
    try {
      const parsed = new URL(sourceUrl)
      if (parsed.hostname === 'www.sicas.com.cn' && /^\/Search\/List$/i.test(parsed.pathname)) {
        degreeId = parsed.searchParams.get('degreeId')
      }
    } catch { /* ignore */ }

    const mappedFromId = degreeId ? SICAS_LISTING_DEGREE_ID[degreeId] : undefined
    const mappedFromDisplay = degreeDisplay ? canonicalizeDegreeToken(degreeDisplay.match(DEGREE_TOKEN_RE)?.[0] || '') : undefined
    const degree = mappedFromId || mappedFromDisplay
    const resolvedDisplay = degreeDisplay || (degree ? degree : undefined)

    return [...dom.window.document.querySelectorAll('.item .detail .top .name > a[href]')].flatMap(anchor => {
      const identity = sicasProgramIdentity(new URL(anchor.getAttribute('href'), sourceUrl).href)
      if (!identity) return []
      const name = normalizeSourceText(anchor.textContent)
      const evidenceText = degree
        ? (resolvedDisplay && resolvedDisplay.includes(degree) ? resolvedDisplay : `${degree}: ${name || identity.programmeSourceId}`)
        : undefined
      const evidenceUrl = (() => {
        try {
          const parsed = new URL(sourceUrl)
          return parsed.origin === new URL(identity.url).origin ? parsed.href : identity.url
        } catch { return identity.url }
      })()
      return [{
        id: `sicas-${identity.programmeSourceId}`,
        programmeSourceId: identity.programmeSourceId,
        schoolSourceId: identity.schoolSourceId,
        schoolId: `sicas-${identity.schoolSourceId}`,
        sourceUrl: identity.url,
        listingSourceUrl: sourceUrl,
        fetchedAt,
        evidenceHash: rawSha256,
        name,
        ...(resolvedDisplay ? { degreeDisplay: resolvedDisplay } : {}),
        ...(degree ? {
          degree,
          fieldEvidence: {
            degree: {
              text: evidenceText,
              selector: '.item .detail .top .name > a',
              sourceUrl: evidenceUrl,
              evidenceHash: rawSha256,
              fetchedAt,
            },
          },
        } : {}),
      }]
    })
  } finally { dom.window.close() }
}
