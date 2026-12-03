import { Bricolage_Grotesque, Geist, Geist_Mono } from 'next/font/google'
import { Box, Container } from '@chakra-ui/react'
import Provider from '../components/ui/provider'
import Background from '../components/background'
import Navbar from '../components/navbar'
import Footer from '../components/footer'
import { profile } from '../lib/profile'
import './globals.css'

const display = Bricolage_Grotesque({
  subsets: ['latin'],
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

export const metadata = {
  title: {
    default: `${profile.nickname} - ${profile.name}`,
    template: `%s - ${profile.name}`
  },
  description,
  authors: [{ name: profile.name }],
  icons: { icon: '/abeeek.png', apple: '/abeeek.png' },
  openGraph: {
    title: `${profile.nickname} - ${profile.name}`,
    description,
    siteName: profile.nickname,
    type: 'website',
    images: ['/abeeek.png']
  },
  twitter: {
    card: 'summary',
    title: `${profile.nickname} - ${profile.name}`,
    description
  }
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbf8f9' },
    { media: '(prefers-color-scheme: dark)', color: '#0d0b0e' }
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
              pb={10}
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
