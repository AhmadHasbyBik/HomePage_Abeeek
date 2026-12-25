// Pages live under /id and /en. Links without a language (old links, or
// someone typing the bare address) are sent to one of them.
const NO_LANG = '/:path((?!(?:id|en)(?:/|$)|_next/|_vercel/)[^.]*)'

const toLang = (lang, has) =>
  ['/', NO_LANG].map(source => ({
    source,
    destination: source === '/' ? `/${lang}` : `/${lang}/:path`,
    permanent: false,
    ...(has && { has: [has] })
  }))

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Games used to live under /works
      {
        source: '/works/:game(snake|tictactoe|match)',
        destination: '/games/:game',
        permanent: true
      },
      // The courses page was removed
      { source: '/courses', destination: '/', permanent: true },

      // /product was shared in Indonesian ads, so it always opens in Indonesian
      { source: '/product', destination: '/id/product', permanent: false },
      // 1. the language picked with the switch, 2. the browser's language,
      // 3. English
      ...toLang('id', { type: 'cookie', key: 'lang', value: 'id' }),
      ...toLang('en', { type: 'cookie', key: 'lang', value: 'en' }),
      ...toLang('id', {
        type: 'header',
        key: 'accept-language',
        value: '(?:id|in)\\b.*'
      }),
      ...toLang('en')
    ]
  }
}

export default nextConfig
