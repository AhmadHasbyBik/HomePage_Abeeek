// Content for /product: the website packages I sell (Basic, Pro, Enterprise)
// and the nine demo designs, in Indonesian and English. The pictures come
// from the ad material through scripts/product-images.mjs.
import brochures from './brochures.json'
import en from './en'
import id from './id'
import images from './images.json'

const COPY = { en, id }

const TIERS = {
  basic: { name: 'Basic' },
  pro: { name: 'Pro', popular: true },
  enterprise: { name: 'Enterprise' }
}

const THEMES = {
  laundry: { tier: 'Basic', dark: '#051f29' },
  kopi: { tier: 'Basic', dark: '#170f0a' },
  bakery: { tier: 'Basic', dark: '#2a070f' },
  arsitek: { tier: 'Pro', dark: '#161514' },
  properti: { tier: 'Pro', dark: '#0a1510' },
  klinik: { tier: 'Pro', dark: '#180c13' },
  pajak: { tier: 'Enterprise', dark: '#0a0b08' },
  kontraktor: { tier: 'Enterprise', dark: '#0a0c10' },
  logistik: { tier: 'Enterprise', dark: '#0e0a1a' }
}

export const getProduct = lang => {
  const copy = COPY[lang]
  const img = key => images[lang][key] ?? null

  return {
    ...copy,
    img,
    tiers: copy.tiers.map(t => ({
      ...t,
      ...TIERS[t.id],
      price: copy.prices[t.id],
      brochure: {
        href: brochures[lang][t.id].href,
        size: `${(brochures[lang][t.id].bytes / 1e6).toLocaleString(lang, { maximumFractionDigits: 1 })} MB`
      }
    })),
    themes: copy.themes.map(t => ({
      ...t,
      ...THEMES[t.id],
      cover: img(`${t.id}/cover`),
      page: img(`${t.id}/page`),
      mobile: img(`${t.id}/mobile-1`),
      slides: copy.slides
        .map(([key, caption]) => {
          const image = img(`${t.id}/${key}`)
          return image && { ...image, caption: `${t.niche} · ${caption}` }
        })
        .filter(Boolean)
    }))
  }
}
