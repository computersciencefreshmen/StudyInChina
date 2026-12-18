import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const mobileRoot = path.resolve(__dirname, '..')
const repoRoot = path.resolve(mobileRoot, '..')
const require = createRequire(import.meta.url)

const sharpPath = [
  path.join(repoRoot, 'node_modules', 'sharp'),
  path.resolve(repoRoot, '..', '..', 'node_modules', 'sharp'),
].find((candidate) => fs.existsSync(candidate))

if (!sharpPath) {
  throw new Error('Could not locate sharp in worktree or parent repository node_modules.')
}

const sharp = require(sharpPath)
const sourceIconPath = path.join(repoRoot, 'public', 'atlas-icon-512.png')
if (!fs.existsSync(sourceIconPath)) {
  throw new Error(`Missing source icon at ${sourceIconPath}`)
}

const BG_COLOR = '#FCF9F7'

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
}

async function generateSquareIcon(outPath, size) {
  ensureDir(outPath)
  await sharp(sourceIconPath)
    .resize(size, size, { fit: 'contain', background: BG_COLOR })
    .flatten({ background: BG_COLOR })
    .png()
    .toFile(outPath)
}

async function generateRoundIcon(outPath, size) {
  ensureDir(outPath)
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`,
  )
  const base = await sharp(sourceIconPath)
    .resize(size, size, { fit: 'contain', background: BG_COLOR })
    .flatten({ background: BG_COLOR })
    .ensureAlpha()
    .toBuffer()

  await sharp(base)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toFile(outPath)
}

async function generateAdaptiveForeground(outPath, size) {
  ensureDir(outPath)
  // Keep full squircle diagonal (~1.21x side) comfortably inside the 60% safe zone for Android 12+ SplashScreen circular masks.
  const innerSize = Math.round(size * 0.45)
  const logoBuf = await sharp(sourceIconPath)
    .resize(innerSize, innerSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: logoBuf, gravity: 'center' }])
    .png()
    .toFile(outPath)
}

async function generateSplash(outPath, width, height) {
  ensureDir(outPath)
  const logoSize = Math.max(72, Math.round(Math.min(width, height) * 0.20))
  const logoBuf = await sharp(sourceIconPath)
    .resize(logoSize, logoSize, { fit: 'contain', background: { r: 252, g: 249, b: 247, alpha: 0 } })
    .png()
    .toBuffer()

  await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: BG_COLOR,
    },
  })
    .composite([{ input: logoBuf, gravity: 'center' }])
    .flatten({ background: BG_COLOR })
    .png()
    .toFile(outPath)
}

async function generateNotificationIcon(outPath, size = 96) {
  ensureDir(outPath)
  const svg = Buffer.from(
    `<svg width="${size}" height="${size}" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">
      <circle cx="48" cy="48" r="38" fill="none" stroke="#FFFFFF" stroke-width="7"/>
      <polygon points="48,19 56,42 79,48 56,54 48,77 40,54 17,48 40,42" fill="#FFFFFF"/>
    </svg>`,
  )
  await sharp(svg).png().toFile(outPath)
}

async function generateFeatureGraphic(outPath) {
  ensureDir(outPath)
  const logoBuf = await sharp(sourceIconPath)
    .resize(260, 260, { fit: 'contain', background: { r: 252, g: 249, b: 247, alpha: 0 } })
    .png()
    .toBuffer()

  const bannerSvg = Buffer.from(
    `<svg width="1024" height="500" viewBox="0 0 1024 500" xmlns="http://www.w3.org/2000/svg">
      <rect width="1024" height="500" fill="#FCF9F7"/>
      <rect x="44" y="44" width="936" height="412" rx="28" fill="#FFFFFF" stroke="#E5DDD6" stroke-width="2"/>
      <rect x="44" y="44" width="936" height="10" rx="5" fill="#B63B2A"/>
      <text x="380" y="168" font-family="Georgia, serif" font-size="22" font-weight="700" letter-spacing="3" fill="#B63B2A">SOURCE-BACKED DIRECTORY</text>
      <text x="380" y="232" font-family="Georgia, serif" font-size="48" font-weight="700" fill="#20201E">Study in China Atlas</text>
      <text x="380" y="292" font-family="Arial, sans-serif" font-size="25" fill="#4B4A45">Verified Universities · Programs · CSC Deadlines</text>
      <text x="380" y="346" font-family="Arial, sans-serif" font-size="21" fill="#6B6861">Direct official links · Zero agency commission bias</text>
    </svg>`,
  )

  await sharp(bannerSvg)
    .composite([{ input: logoBuf, left: 86, top: 120 }])
    .flatten({ background: BG_COLOR })
    .png()
    .toFile(outPath)
}

async function main() {
  const androidRes = path.join(mobileRoot, 'android', 'app', 'src', 'main', 'res')
  const mipmapSizes = [
    { density: 'mdpi', legacy: 48, adaptive: 108 },
    { density: 'hdpi', legacy: 72, adaptive: 162 },
    { density: 'xhdpi', legacy: 96, adaptive: 216 },
    { density: 'xxhdpi', legacy: 144, adaptive: 324 },
    { density: 'xxxhdpi', legacy: 192, adaptive: 432 },
  ]

  for (const item of mipmapSizes) {
    const dir = path.join(androidRes, `mipmap-${item.density}`)
    await generateSquareIcon(path.join(dir, 'ic_launcher.png'), item.legacy)
    await generateRoundIcon(path.join(dir, 'ic_launcher_round.png'), item.legacy)
    await generateAdaptiveForeground(path.join(dir, 'ic_launcher_foreground.png'), item.adaptive)
  }

  await generateNotificationIcon(path.join(androidRes, 'drawable', 'ic_stat_atlas.png'), 96)
  await generateSplash(path.join(androidRes, 'drawable', 'splash.png'), 720, 1280)

  const splashTargets = [
    ['drawable-port-mdpi', 320, 480],
    ['drawable-port-hdpi', 480, 800],
    ['drawable-port-xhdpi', 720, 1280],
    ['drawable-port-xxhdpi', 960, 1600],
    ['drawable-port-xxxhdpi', 1280, 1920],
    ['drawable-land-mdpi', 480, 320],
    ['drawable-land-hdpi', 800, 480],
    ['drawable-land-xhdpi', 1280, 720],
    ['drawable-land-xxhdpi', 1600, 960],
    ['drawable-land-xxxhdpi', 1920, 1280],
  ]

  for (const [folder, width, height] of splashTargets) {
    await generateSplash(path.join(androidRes, folder, 'splash.png'), width, height)
  }

  const iosAssets = path.join(mobileRoot, 'ios', 'App', 'App', 'Assets.xcassets')
  await generateSquareIcon(path.join(iosAssets, 'AppIcon.appiconset', 'AppIcon-512@2x.png'), 1024)
  for (const name of ['splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png']) {
    await generateSplash(path.join(iosAssets, 'Splash.imageset', name), 2732, 2732)
  }

  const storeAssets = path.join(repoRoot, 'docs', 'mobile', 'store-assets')
  await generateSquareIcon(path.join(storeAssets, 'play-store-icon-512.png'), 512)
  await generateFeatureGraphic(path.join(storeAssets, 'play-store-feature-1024x500.png'))

  console.log('Generated Android, iOS, notification, splash, and Play Store assets.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
