import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { gunzipSync } from 'node:zlib'

const root = process.cwd()
const ocrDir = join(root, 'public', 'ocr')
const langDir = join(ocrDir, 'lang')

mkdirSync(ocrDir, { recursive: true })
mkdirSync(langDir, { recursive: true })

const filesToCopy = [
  ['node_modules/tesseract.js/dist/worker.min.js', 'worker.min.js'],
  ['node_modules/tesseract.js-core/tesseract-core-lstm.js', 'tesseract-core-lstm.js'],
  ['node_modules/tesseract.js-core/tesseract-core-lstm.wasm', 'tesseract-core-lstm.wasm'],
  ['node_modules/tesseract.js-core/tesseract-core-simd-lstm.js', 'tesseract-core-simd-lstm.js'],
  ['node_modules/tesseract.js-core/tesseract-core-simd-lstm.wasm', 'tesseract-core-simd-lstm.wasm'],
  ['node_modules/tesseract.js-core/tesseract-core-relaxedsimd-lstm.js', 'tesseract-core-relaxedsimd-lstm.js'],
  ['node_modules/tesseract.js-core/tesseract-core-relaxedsimd-lstm.wasm', 'tesseract-core-relaxedsimd-lstm.wasm'],
]

for (const [srcRel, destName] of filesToCopy) {
  copyFileSync(join(root, srcRel), join(ocrDir, destName))
}

const langModels = [
  ['eng', 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz'],
  ['chi_sim', 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/chi_sim/4.0.0_best_int/chi_sim.traineddata.gz'],
]

const { writeFileSync } = await import('node:fs')
for (const [lang, url] of langModels) {
  const dest = join(langDir, `${lang}.traineddata.gz`)
  if (!existsSync(dest)) {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`)
    const buf = Buffer.from(await res.arrayBuffer())
    gunzipSync(buf)
    writeFileSync(dest, buf)
  } else {
    const { readFileSync } = await import('node:fs')
    gunzipSync(readFileSync(dest))
  }
}

let total = 0
for (const [, name] of filesToCopy) total += statSync(join(ocrDir, name)).size
for (const [lang] of langModels) total += statSync(join(langDir, `${lang}.traineddata.gz`)).size
console.log(`OCR assets ready in public/ocr/ (${(total / (1024 * 1024)).toFixed(2)} MB)`)
