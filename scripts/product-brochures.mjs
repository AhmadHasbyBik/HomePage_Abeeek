// Copies the package brochures (PDF) from the ad material to
// public/files/product/{id,en} and lists them, with their sizes, in
// lib/product/brochures.json. Run it again whenever the brochures change:
//   node scripts/product-brochures.mjs "/path/to/materi-iklan"
//
// The proposals are left out on purpose: they are blank forms with editable
// prices and a signature page, meant to be filled in and sent by hand.
import { copyFile, mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.join(import.meta.dirname, '..')
const SOURCE = path.resolve(process.argv[2] ?? path.join(ROOT, 'materi-iklan'))

// the name visitors see in their downloads folder
const FILE_NAME = {
  id: tier => `brosur-website-${tier}.pdf`,
  en: tier => `website-brochure-${tier}.pdf`
}

const list = { id: {}, en: {} }
for (const lang of ['id', 'en']) {
  await mkdir(path.join(ROOT, 'public/files/product', lang), {
    recursive: true
  })
  for (const tier of ['basic', 'pro', 'enterprise']) {
    const from = path.join(SOURCE, lang, 'dokumen', `brosur-${tier}.pdf`)
    const href = `/files/product/${lang}/${FILE_NAME[lang](tier)}`
    await copyFile(from, path.join(ROOT, 'public', href))
    list[lang][tier] = { href, bytes: (await stat(from)).size }
  }
}
await writeFile(
  path.join(ROOT, 'lib/product/brochures.json'),
  `${JSON.stringify(list, null, 2)}\n`
)
console.log('6 brochures copied')
