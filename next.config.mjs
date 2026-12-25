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

      // The language picked with the switch, otherwise English
      ...toLang('id', { type: 'cookie', key: 'lang', value: 'id' }),
      ...toLang('en')
    ]
  }
}

export default nextConfig
