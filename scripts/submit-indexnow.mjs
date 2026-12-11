const KEY = '8f3c9a4b7d2e1056c4a9b2f8e7d31604'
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
