// The site comes in Indonesian (/id/…) and English (/en/…)
export const LANGS = ['id', 'en'] as const
export type Lang = (typeof LANGS)[number]

// Remembers the visitor's choice; next.config.mjs reads it for links
// without a language in them
export const LANG_COOKIE = 'lang'

export const isLang = (value?: string): value is Lang =>
  LANGS.includes(value as Lang)

// const t = pick(lang); t('Play again', 'Main lagi')
export const pick =
  (lang: Lang) =>
  <T>(en: T, id: T): T =>
    lang === 'id' ? id : en

// ('/games', 'id') -> '/id/games'
export const localePath = (path: string, lang: Lang) =>
  `/${lang}${path === '/' ? '' : path}`

// '/id/games' -> '/games'
export const stripLang = (pathname: string) =>
  pathname.replace(/^\/(id|en)(?=\/|$)/, '') || '/'

// <link rel="canonical"> and hreflang for a page that exists in both languages
export const alternates = (path: string, lang: Lang) => ({
  canonical: localePath(path, lang),
  languages: {
    id: localePath(path, 'id'),
    en: localePath(path, 'en'),
    'x-default': localePath(path, 'en')
  }
})
