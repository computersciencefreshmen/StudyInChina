const KEY = 'c4d91a7e5b3f8024d6a1c8e3f9b27405'
const HOST = 'studyinchinaatlas.com'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`

const PATHS = [
  '/en',
  '/zh',
  '/ru',
  '/en/match',
  '/zh/match',
  '/ru/match',
  '/en/pricing',
  '/zh/pricing',
  '/en/partners',
  '/zh/partners',
  '/en/contact',
  '/zh/contact',
  '/en/tools',
  '/zh/tools',
  '/ru/tools',
  '/en/countries/thailand',
  '/en/countries/vietnam',
  '/en/countries/indonesia',
  '/en/countries/bangladesh',
  '/en/countries/nigeria',
  '/en/countries/kazakhstan',
  '/en/countries/malaysia',
  '/en/countries/uzbekistan',
  '/en/countries/kenya',
  '/en/countries/ghana',
  '/en/countries/egypt',
  '/en/countries/myanmar',
  '/en/countries/ethiopia',
  '/en/countries/tanzania',
  '/en/countries/nepal',
  '/en/countries/india',
  '/en/countries/morocco',
  '/en/countries/cambodia',
  '/en/countries/mongolia',
  '/en/countries/laos',
  '/en/countries/sri-lanka',
  '/en/countries/zimbabwe',
  '/en/countries/saudi-arabia',
  '/en/countries/south-africa',
  '/en/countries/kyrgyzstan',
  '/en/countries/algeria',
  '/en/countries/cameroon',
  '/en/countries/turkmenistan',
  '/en/countries/tajikistan',
  '/en/countries/iraq',
  '/en/countries/jordan',
  '/en/countries/philippines',
  '/en/countries/turkey',
  '/en/countries/brazil',
  '/en/countries/peru',
  '/en/countries/pakistan',
  '/en/countries/south-korea',
  '/en/countries/japan',
  '/en/countries/singapore',
  '/en/countries/united-states',
  '/en/countries/united-kingdom',
  '/en/countries/germany',
  '/en/countries/france',
  '/en/countries/canada',
  '/en/countries/australia',
  '/en/countries/spain',
  '/en/countries/italy',
  '/en/countries/united-arab-emirates',
  '/en/countries/mexico',
  '/en/countries/colombia',
  '/en/countries/poland',
  '/en/countries/netherlands',
  '/en/countries/sweden',
  '/en/countries/argentina',
  '/en/countries/chile',
  '/en/countries/azerbaijan',
  '/en/countries/belarus',
  '/en/countries/uganda',
  '/en/countries/oman',
  '/en/countries/russia',
  '/ru/countries/russia',
  '/en/guides/professor-outreach-email-templates',
  '/zh/guides/professor-outreach-email-templates',
  '/ru/guides/professor-outreach-email-templates',
  '/en/guides/csca-2027-exam-preparation-guide',
  '/zh/guides/csca-2027-exam-preparation-guide',
  '/ru/guides/csca-2027-exam-preparation-guide',
  '/en/collections',
  '/zh/collections',
  '/en/collections/csc-2027-deadlines',
  '/zh/collections/csc-2027-deadlines',
  '/ru/collections/csc-2027-deadlines',
  '/en/collections/mbbs-in-china',
  '/zh/collections/mbbs-in-china',
  '/en/collections/pakistan-csc-mbbs-2027',
  '/zh/collections/pakistan-csc-mbbs-2027',
  '/en/collections/english-taught-masters',
  '/en/collections/csc-scholarship-universities',
  '/en/collections/direct-application-vs-agencies',
  '/en/collections/top-study-cities',
  '/en/universities',
  '/en/programs',
  '/en/scholarships',
  '/en/cities',
]

// For an admissions release, use only the public sitemap. Draft, expired and
// non-indexable records from the editing catalogue must not be submitted.
async function admissionsUrls(day) {
  const origin = `https://${HOST}`
  const sitemap = await fetch(origin + '/sitemap.xml', { redirect: 'error', signal: AbortSignal.timeout(30000) })
  if (!sitemap.ok) throw new Error('Sitemap HTTP ' + sitemap.status)
  const urls = new Set()
  for (const [block] of (await sitemap.text()).matchAll(/<url>[\s\S]*?<\/url>/gu)) {
    const loc = /<loc>([^<]+)<\/loc>/u.exec(block)?.[1]
    if (!loc?.startsWith(origin + '/')) continue
    const path = loc.slice(origin.length)
    const reviewed = /<lastmod>(\d{4}-\d{2}-\d{2})/u.exec(block)?.[1]
    if (/^\/(en|zh|ru)\/cases(?:\/[a-z0-9-]+)?$/u.test(path)
      || (reviewed === day && /^\/(en|zh|ru)\/programs\/[a-z0-9-]+$/u.test(path))) urls.add(loc)
  }
  if (!['en', 'zh', 'ru'].every(lang => urls.has(origin + '/' + lang + '/cases'))) {
    throw new Error('The live sitemap does not yet contain all three case indexes')
  }
  return Array.from(urls)
}

async function main() {
  const args = process.argv.slice(2)
  const release = args.find(a => /^--admissions=\d{4}-\d{2}-\d{2}$/u.test(a))
  if (args.some(a => a !== release && a !== '--dry-run')) throw new Error('Use [--admissions=YYYY-MM-DD] [--dry-run]')
  const urlList = release ? await admissionsUrls(release.split('=')[1]) : PATHS.map((p) => `https://${HOST}${p}`)
  if (args.includes('--dry-run')) { console.log(JSON.stringify(urlList)); return }
  const keyFile = await fetch(KEY_LOCATION, { redirect: 'error', signal: AbortSignal.timeout(15000) })
  if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) throw new Error('IndexNow ownership key is unavailable')
  console.log('Submitting ' + urlList.length + ' canonical URLs to IndexNow')
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(30000),
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  })
  const text = await res.text()
  console.log(`IndexNow response HTTP ${res.status}: ${text || '(empty body)'}`)
  if (res.status < 200 || res.status >= 300) {
    process.exit(1)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
