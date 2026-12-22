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

async function main() {
  const urlList = PATHS.map((p) => `https://${HOST}${p}`)
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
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
