// The published sitemap owns the release manifest. No per-school allowlist
// and no automatic re-submission of unchanged cases on unrelated releases.
const origin = 'https://studyinchinaatlas.com'
const languages = ['en', 'zh', 'ru']
const admissions = /^(?:cases|programs|universities|scholarships|collections)(?:\/[a-z0-9-]+)?$|^(?:match|pricing|contact)$/u

export function releaseUrls(xml, day) {
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(day) || !Number.isFinite(Date.parse(day))
    || new Date(day).toISOString().slice(0, 10) !== day) throw new Error('Invalid release day')
  const published = new Map()
  for (const [block] of xml.matchAll(/<url>[\s\S]*?<\/url>/gu)) {
    const loc = /<loc>([^<]+)<\/loc>/u.exec(block)?.[1]
    if (!loc?.startsWith(origin + '/')) continue
    const parts = /^\/(en|zh|ru)\/([a-z0-9-]+(?:\/[a-z0-9-]+)?)$/u.exec(loc.slice(origin.length))
    if (!parts) continue
    const [, language, path] = parts
    if (!admissions.test(path) || /^programs\/(cucas|sicas)-/u.test(path)) continue
    const modified = /<lastmod>(\d{4}-\d{2}-\d{2})(?:T[^<]+)?<\/lastmod>/u.exec(block)?.[1]
    const translations = published.get(path) ?? new Map()
    if (translations.has(language)) throw new Error('Duplicate sitemap entry for ' + path)
    translations.set(language, modified)
    published.set(path, translations)
  }
  const complete = path => languages.every(lang => published.get(path)?.has(lang))
  if (!complete('match')) throw new Error('The live sitemap is missing the matching pages')
  if (!complete('cases') || ![...published.keys()].some(p => p.startsWith('cases/'))) {
    throw new Error('The live sitemap is missing a case index or translation')
  }
  const urls = []
  for (const [path, translations] of published) {
    const changed = languages.filter(lang => translations.get(lang) === day)
    if ((changed.length || path.startsWith('cases/')) && !complete(path)) {
      throw new Error('Missing sitemap translation for ' + path)
    }
    for (const language of changed) urls.push(origin + '/' + language + '/' + path)
  }
  return urls.sort()
}
