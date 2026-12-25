// Turns the ad material (a folder with id/ and en/) into the pictures on
// /product:
// WebP files in public/images/product/{id,en}, their sizes in
// lib/product/images.json, and the JPG shown when the page is shared.
// Run it again whenever the ad material changes. The material itself is not
// kept in this repository, so say where it is:
//   node scripts/product-images.mjs "/path/to/materi-iklan"
import { existsSync } from 'node:fs'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.join(import.meta.dirname, '..')
const SOURCE = path.resolve(process.argv[2] ?? path.join(ROOT, 'materi-iklan'))
const OUT = path.join(ROOT, 'public/images/product')

const THEMES = {
  laundry: 'basic/theme-laundry',
  kopi: 'basic/theme-kopi',
  bakery: 'basic/theme-bakery',
  arsitek: 'pro/theme-arsitek',
  properti: 'pro/theme-properti',
  klinik: 'pro/theme-klinik',
  pajak: 'enterprise/theme-konsultan-pajak',
  kontraktor: 'enterprise/theme-kontraktor',
  logistik: 'enterprise/theme-logistik'
}

// name on the site -> [file in the theme folder, width]
const THEME_FILES = {
  cover: ['iklan/01-feed-1080x1080', 1080],
  'carousel-1': ['iklan/carousel-1-hook-1080x1080', 1080],
  'carousel-2': ['iklan/carousel-2-desktop-1080x1080', 1080],
  'carousel-3': ['iklan/carousel-3-mobile-1080x1080', 1080],
  // the fourth slide shows the admin panel, or the speed for Basic
  'carousel-4': [
    ['iklan/carousel-4-admin-1080x1080', 'iklan/carousel-4-cepat-1080x1080'],
    1080
  ],
  'carousel-5': ['iklan/carousel-5-cta-1080x1080', 1080],
  multi: ['iklan/07-multi-halaman-1080x1080', 1080],
  page: ['screenshot/desktop/desktop-halaman-penuh', 720],
  'desktop-1': ['screenshot/desktop/desktop-01-hero', 1600],
  'desktop-2': ['screenshot/desktop/desktop-02', 1600],
  'desktop-3': ['screenshot/desktop/desktop-03', 1600],
  'mobile-1': ['screenshot/mobile/mobile-01-hero', 585],
  'mobile-2': ['screenshot/mobile/mobile-02', 585],
  'mobile-3': ['screenshot/mobile/mobile-03', 585],
  'admin-login': ['screenshot/admin/admin-00-login', 1600],
  'admin-1': ['screenshot/admin/admin-01-dasbor', 1600],
  'admin-2': [
    [
      'screenshot/admin/admin-03-admin-papan-prospek',
      'screenshot/admin/admin-03-admin-lead-board'
    ],
    1600
  ]
}
// only some packages have these
const OPTIONAL = new Set(['multi', 'admin-login', 'admin-1', 'admin-2'])

// The Indonesian clinic's square ad was exported with the wrong picture (the
// overview of all designs), so its cover is cut from the portrait ad instead
const COVER_FROM_PORTRAIT = new Set(['id/klinik'])

const SHARE_PRICE = { id: 'Mulai Rp699.000', en: 'From $99' }

// Colour along the top edge of a mobile screenshot, so the phone's status bar
// blends into the page under it
const topEdge = async file => {
  const { width } = await sharp(file).metadata()
  const { data } = await sharp(file)
    .extract({ left: 0, top: 0, width, height: 2 })
    .resize(1, 1)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const [r, g, b] = data
  return {
    bg: `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')}`,
    dark: 0.299 * r + 0.587 * g + 0.114 * b < 128
  }
}

if (!existsSync(SOURCE)) throw new Error(`No ad material in ${SOURCE}`)

const jobs = []
for (const lang of ['id', 'en']) {
  jobs.push({
    lang,
    key: 'all/semua-tema',
    file: path.join(SOURCE, lang, '00-semua-tema/semua-tema-1920x1080.png'),
    width: 1920
  })
  for (const [theme, folder] of Object.entries(THEMES))
    for (const [name, [files, width]] of Object.entries(THEME_FILES)) {
      const portrait =
        name === 'cover' && COVER_FROM_PORTRAIT.has(`${lang}/${theme}`)
      const candidates = [portrait ? 'iklan/02-portrait-1080x1350' : files]
        .flat()
        .map(f => path.join(SOURCE, lang, folder, `${f}.png`))
      const file = candidates.find(existsSync)
      if (file)
        jobs.push({
          lang,
          key: `${theme}/${name}`,
          file,
          width,
          square: portrait
        })
      else if (!OPTIONAL.has(name)) throw new Error(`Missing ${candidates[0]}`)
    }
}

for (const lang of ['id', 'en'])
  await rm(path.join(OUT, lang), { recursive: true, force: true })

const sizes = { id: {}, en: {} }
const convert = async ({ lang, key, file, width, square }) => {
  const out = path.join(OUT, lang, `${key}.webp`)
  await mkdir(path.dirname(out), { recursive: true })
  const info = await sharp(file)
    .resize({
      width,
      withoutEnlargement: true,
      ...(square && { height: width, position: 'top' })
    })
    .webp({ quality: 80 })
    .toFile(out)
  sizes[lang][key] = {
    src: `/images/product/${lang}/${key}.webp`,
    width: info.width,
    height: info.height,
    ...(key.endsWith('/mobile-1') && { statusBar: await topEdge(file) })
  }
}

// a few at a time, to keep memory in check
const queue = [...jobs]
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await convert(queue.shift())
  })
)

// Share picture: JPG, because WhatsApp does not preview WebP
for (const lang of ['id', 'en']) {
  const label = SHARE_PRICE[lang]
  const w = 90 + label.length * 21
  const pill = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w + 20}" height="110">
      <g transform="rotate(-2 ${w / 2 + 10} 55)">
        <rect x="10" y="15" width="${w}" height="80" rx="40" fill="#f5c043"/>
        <text x="${w / 2 + 10}" y="69" text-anchor="middle" fill="#14121a"
          font-family="Helvetica Neue, Arial, sans-serif" font-weight="700"
          font-size="38">${label}</text>
      </g>
    </svg>`
  )
  const picture = await sharp(
    path.join(SOURCE, lang, '00-semua-tema/semua-tema-1920x1080.png')
  )
    .composite([{ input: pill, left: 88, top: 412 }])
    .png()
    .toBuffer()
  await sharp(picture)
    .resize(1200, 630, { fit: 'cover' })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(OUT, lang, 'share.jpg'))
}

const ordered = Object.fromEntries(
  Object.entries(sizes).map(([lang, all]) => [
    lang,
    Object.fromEntries(
      jobs.filter(j => j.lang === lang).map(j => [j.key, all[j.key]])
    )
  ])
)
await mkdir(path.join(ROOT, 'lib/product'), { recursive: true })
await writeFile(
  path.join(ROOT, 'lib/product/images.json'),
  `${JSON.stringify(ordered, null, 2)}\n`
)
console.log(`${jobs.length} pictures written`)
