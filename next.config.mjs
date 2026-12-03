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
      { source: '/courses', destination: '/', permanent: true }
    ]
  }
}

export default nextConfig
