/**
 * Party Night — Icon & Splash Generator
 * File: scripts/convert-icons.js
 *
 * Run with: node scripts/convert-icons.js
 * Requires: npm install sharp --save-dev
 *
 * Generates:
 *   public/icons/icon-{72,96,128,144,152,192,384,512}.png
 *   public/icons/icon-maskable-{192,512}.png
 *   public/icons/apple-touch-icon.png (180×180)
 *   public/splash/splash-{size}.png   (all iOS sizes)
 *   public/og-image.png               (1200×630 for social sharing)
 */

import sharp from 'sharp'
import fs    from 'fs'
import path  from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT      = path.resolve(__dirname, '..')
const SVG_PATH  = path.resolve(ROOT, 'public/icons/logo_icon_512.svg')

// ─── Output directories ───────────────────────────────────────────────────────
const ICONS_DIR    = path.resolve(ROOT, 'public/icons')
const SPLASH_DIR   = path.resolve(ROOT, 'public/splash')
const PUBLIC_DIR   = path.resolve(ROOT, 'public')

;[ICONS_DIR, SPLASH_DIR].forEach(dir => fs.mkdirSync(dir, { recursive: true }))

// ─── Icon sizes ───────────────────────────────────────────────────────────────
const ICON_SIZES = [72, 96, 128, 144, 152, 192, 384, 512]

// ─── iOS Splash screen sizes ──────────────────────────────────────────────────
// [width, height, device]
const SPLASH_SIZES = [
  [640,  1136, 'iphone-se-1st'],
  [750,  1334, 'iphone-6-7-8'],
  [1242, 2208, 'iphone-6-7-8-plus'],
  [1125, 2436, 'iphone-x-xs-11pro'],
  [828,  1792, 'iphone-xr-11'],
  [1242, 2688, 'iphone-xs-max-11-pro-max'],
  [1170, 2532, 'iphone-12-13-14'],
  [1284, 2778, 'iphone-12-13-14-pro-max'],
  [1179, 2556, 'iphone-14-pro'],
  [1290, 2796, 'iphone-14-pro-max'],
  [1536, 2048, 'ipad-mini-air'],
  [2048, 2732, 'ipad-pro-12-9'],
]

// ─── Brand colours ────────────────────────────────────────────────────────────
const BG_COLOR   = { r: 10, g: 10, b: 15, alpha: 1 }   // #0a0a0f
const PINK       = { r: 255, g: 45, b: 107, alpha: 1 }  // #ff2d6b

// ─── Helper: SVG buffer ───────────────────────────────────────────────────────
const svgBuffer = fs.readFileSync(SVG_PATH)

// ─── Generate standard icons ──────────────────────────────────────────────────
async function generateIcons() {
  console.log('\n📱 Generating standard icons...')

  for (const size of ICON_SIZES) {
    const outPath = path.resolve(ICONS_DIR, `icon-${size}.png`)
    await sharp(svgBuffer)
      .resize(size, size, { fit: 'contain', background: BG_COLOR })
      .png({ compressionLevel: 9, quality: 100 })
      .toFile(outPath)

    console.log(`  ✓ icon-${size}.png`)
  }

  // Apple touch icon (180×180)
  await sharp(svgBuffer)
    .resize(180, 180, { fit: 'contain', background: BG_COLOR })
    .png({ compressionLevel: 9 })
    .toFile(path.resolve(ICONS_DIR, 'apple-touch-icon.png'))
  console.log('  ✓ apple-touch-icon.png')
}

// ─── Generate maskable icons ──────────────────────────────────────────────────
// Maskable icons need padding — safe zone is inner 80% of the icon.
// We scale the logo to 72% and center it on a solid background.
async function generateMaskableIcons() {
  console.log('\n🎭 Generating maskable icons...')

  for (const size of [192, 512]) {
    const logoSize  = Math.round(size * 0.72) // 72% — fits inside safe zone
    const outPath   = path.resolve(ICONS_DIR, `icon-maskable-${size}.png`)

    // Resize logo
    const logoBuffer = await sharp(svgBuffer)
      .resize(logoSize, logoSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer()

    // Compose on solid background
    await sharp({
      create: {
        width: size, height: size,
        channels: 4,
        background: BG_COLOR,
      }
    })
    .composite([{
      input: logoBuffer,
      gravity: 'center',
    }])
    .png({ compressionLevel: 9 })
    .toFile(outPath)

    console.log(`  ✓ icon-maskable-${size}.png`)
  }
}

// ─── Generate splash screens ─────────────────────────────────────────────────
// Each splash: solid dark background + centered logo + app name
async function generateSplashes() {
  console.log('\n🌅 Generating iOS splash screens...')

  for (const [w, h, device] of SPLASH_SIZES) {
    const outPath   = path.resolve(SPLASH_DIR, `splash-${w}x${h}.png`)
    const logoSize  = Math.round(Math.min(w, h) * 0.28)

    const logoBuffer = await sharp(svgBuffer)
      .resize(logoSize, logoSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer()

    // Create background with gradient overlay using SVG
    const bgSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
        <rect width="${w}" height="${h}" fill="#0a0a0f"/>
        <!-- Subtle radial glow -->
        <radialGradient id="g" cx="50%" cy="45%" r="40%">
          <stop offset="0%"   stop-color="#ff2d6b" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="#0a0a0f" stop-opacity="0"/>
        </radialGradient>
        <rect width="${w}" height="${h}" fill="url(#g)"/>
      </svg>
    `

    const bgBuffer = await sharp(Buffer.from(bgSvg))
      .png()
      .toBuffer()

    // App name text overlay
    const textY   = Math.round(h * 0.5 + logoSize * 0.5 + 28)
    const fontSize = Math.round(Math.min(w, h) * 0.04)
    const textSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
        <text
          x="${w / 2}" y="${textY}"
          text-anchor="middle"
          font-family="'Helvetica Neue', Arial, sans-serif"
          font-size="${fontSize}"
          font-weight="800"
          letter-spacing="${Math.round(fontSize * 0.12)}"
          fill="rgba(255,255,255,0.35)"
        >PARTY NIGHT</text>
      </svg>
    `

    const textBuffer = await sharp(Buffer.from(textSvg)).png().toBuffer()

    await sharp(bgBuffer)
      .composite([
      { 
        input: logoBuffer, 
        top: Math.round(h * 0.5 - 200 * 0.5 - 200 * 0.05), 
        left: Math.round(w * 0.5 - 200 * 0.5) 
      },
      { input: textBuffer, top: 0, left: 0 },
    ])  
      .png({ compressionLevel: 8 })
      .toFile(outPath)

    console.log(`  ✓ splash-${w}x${h}.png  (${device})`)
  }
}

// ─── Generate OG image (1200×630) ────────────────────────────────────────────
async function generateOGImage() {
  console.log('\n🖼️  Generating OG image...')

  const W = 1200, H = 630
  const logoSize = 200

  const logoBuffer = await sharp(svgBuffer)
    .resize(logoSize, logoSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()

  const bgSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
      <rect width="${W}" height="${H}" fill="#0a0a0f"/>
      <radialGradient id="g1" cx="30%" cy="50%" r="50%">
        <stop offset="0%"   stop-color="#ff2d6b" stop-opacity="0.2"/>
        <stop offset="100%" stop-color="#0a0a0f" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="g2" cx="70%" cy="50%" r="50%">
        <stop offset="0%"   stop-color="#9b5de5" stop-opacity="0.15"/>
        <stop offset="100%" stop-color="#0a0a0f" stop-opacity="0"/>
      </radialGradient>
      <rect width="${W}" height="${H}" fill="url(#g1)"/>
      <rect width="${W}" height="${H}" fill="url(#g2)"/>
      <!-- Title -->
      <text x="${W / 2}" y="290"
        text-anchor="middle"
        font-family="'Helvetica Neue', Arial, sans-serif"
        font-size="80" font-weight="900"
        letter-spacing="-2"
        fill="#ffffff">PARTY NIGHT</text>
      <!-- Subtitle -->
      <text x="${W / 2}" y="355"
        text-anchor="middle"
        font-family="'Helvetica Neue', Arial, sans-serif"
        font-size="28" font-weight="500"
        letter-spacing="3"
        fill="rgba(255,255,255,0.35)">11 GAMES · ONE PHONE · 100% FREE</text>
      <!-- Game icons row -->
      <text x="${W / 2}" y="430"
        text-anchor="middle"
        font-size="36"
        fill="rgba(255,255,255,0.5)">🎭  🕵️  🫦  ⚡  🤫  🇰🇪  🎲  🔥  🍺  🗂️</text>
    </svg>
  `

  await sharp(Buffer.from(bgSvg))
    .png({ compressionLevel: 9 })
    .toFile(path.resolve(PUBLIC_DIR, 'og-image.png'))

  console.log('  ✓ og-image.png  (1200×630)')
}

// ─── Generate favicon.svg symlink ────────────────────────────────────────────
function linkFavicon() {
  const dest = path.resolve(PUBLIC_DIR, 'favicon.svg')
  if (!fs.existsSync(dest)) {
    fs.copyFileSync(SVG_PATH, dest)
    console.log('\n🔗 favicon.svg copied')
  }
}

// ─── Run all ──────────────────────────────────────────────────────────────────
async function main() {
  console.log('🎉 Party Night — Icon & Splash Generator')
  console.log('═'.repeat(42))

  try {
    await generateIcons()
    await generateMaskableIcons()
    await generateSplashes()
    await generateOGImage()
    linkFavicon()

    console.log('\n✅ All assets generated successfully!\n')
    console.log('Next steps:')
    console.log('  1. npm run dev    — test locally')
    console.log('  2. npm run build  — production build')
    console.log('  3. npm run preview — test the built PWA\n')
  } catch (err) {
    console.error('\n❌ Error generating assets:', err.message)
    console.error('\nMake sure sharp is installed: npm install sharp --save-dev')
    process.exit(1)
  }
}

main()
