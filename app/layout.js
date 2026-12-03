import { Fraunces, Geist, Geist_Mono } from 'next/font/google'
import { Box, Container } from '@chakra-ui/react'
import Provider from '../components/ui/provider'
import Background from '../components/background'
import Navbar from '../components/navbar'
import Footer from '../components/footer'
import { profile } from '../lib/profile'
import './globals.css'

const display = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['SOFT', 'WONK', 'opsz'],
  display: 'swap',
  variable: '--font-display'
})
const sans = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans'
})
const mono = Geist_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono'
})

const description = `${profile.name} - ${profile.role}. ${profile.tagline}.`

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.nickname} - ${profile.name}`,
    template: `%s - ${profile.name}`
  },
  description,
  authors: [{ name: profile.name }],
  icons: {
    icon: [{ url: '/favicon-circle.png', type: 'image/png', sizes: '256x256' }],
    apple: '/knight-cat-icon.png'
  },
  openGraph: {
    title: `${profile.nickname} - ${profile.name}`,
    description,
    siteName: profile.nickname,
    type: 'website',
    images: [{ url: '/knight-cat.jpg', width: 640, height: 640 }]
  },
  twitter: {
    card: 'summary',
    images: ['/knight-cat.jpg'],
    title: `${profile.nickname} - ${profile.name}`,
    description
  }
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fff7f4' },
    { media: '(prefers-color-scheme: dark)', color: '#150e16' }
  ]
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Provider>
          <Background />
          <Navbar />
          <Box as="main" position="relative">
            <Container
              maxW="5xl"
              pt={{ base: 24, md: 28 }}
              pb="calc(clamp(150px, 32vh, 330px) + 12px)"
              px={{ base: 4, md: 6 }}
            >
              {children}
              <Footer />
            </Container>
          </Box>
        </Provider>
      </body>
    </html>
  )
}
