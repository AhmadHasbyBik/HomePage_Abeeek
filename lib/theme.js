import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'

// "Disco cat" theme. Brand pink comes from the site icon (#F5B8C0 = brand.300),
// with lilac and aqua as party accents.
const config = defineConfig({
  globalCss: {
    html: {
      colorPalette: 'brand',
      bg: 'bg.page',
      scrollBehavior: 'smooth'
    },
    body: {
      bg: 'transparent',
      color: 'fg.page',
      fontFamily: 'body',
      minH: '100dvh',
      overflowX: 'hidden',
      WebkitFontSmoothing: 'antialiased'
    },
    '::selection': {
      bg: 'brand.300',
      color: 'brand.950'
    }
  },
  theme: {
    tokens: {
      fonts: {
        heading: { value: 'var(--font-display), system-ui, sans-serif' },
        body: { value: 'var(--font-sans), system-ui, sans-serif' },
        mono: { value: 'var(--font-mono), ui-monospace, monospace' }
      },
      colors: {
        brand: {
          50: { value: '#fff5f7' },
          100: { value: '#ffe8ec' },
          200: { value: '#fcd3da' },
          300: { value: '#f5b8c0' },
          400: { value: '#ec8f9d' },
          500: { value: '#e06a7d' },
          600: { value: '#c94b61' },
          700: { value: '#a83a4e' },
          800: { value: '#8a3243' },
          900: { value: '#722d3b' },
          950: { value: '#40151f' }
        },
        lilac: { value: '#b8a4f5' },
        aqua: { value: '#8fe3e0' }
      }
    },
    semanticTokens: {
      colors: {
        brand: {
          solid: { value: '{colors.brand.300}' },
          contrast: { value: '{colors.brand.950}' },
          fg: {
            value: { _light: '{colors.brand.700}', _dark: '{colors.brand.300}' }
          },
          muted: {
            value: { _light: '{colors.brand.200}', _dark: '{colors.brand.800}' }
          },
          subtle: {
            value: {
              _light: '{colors.brand.100}',
              _dark: 'rgba(245,184,192,0.12)'
            }
          },
          emphasized: {
            value: { _light: '{colors.brand.300}', _dark: '{colors.brand.700}' }
          },
          focusRing: {
            value: { _light: '{colors.brand.500}', _dark: '{colors.brand.400}' }
          },
          border: {
            value: { _light: '{colors.brand.400}', _dark: '{colors.brand.400}' }
          }
        },
        bg: {
          page: { value: { _light: '#fbf8f9', _dark: '#0d0b0e' } },
          card: {
            value: {
              _light: 'rgba(255,255,255,0.72)',
              _dark: 'rgba(255,255,255,0.04)'
            }
          },
          nav: {
            value: {
              _light: 'rgba(255,255,255,0.72)',
              _dark: 'rgba(24,20,26,0.72)'
            }
          }
        },
        fg: {
          page: { value: { _light: '#1d1720', _dark: '#f3eef2' } },
          soft: { value: { _light: '#6e6372', _dark: '#a79da9' } }
        },
        border: {
          card: {
            value: {
              _light: 'rgba(29,23,32,0.09)',
              _dark: 'rgba(255,255,255,0.08)'
            }
          }
        }
      }
    }
  }
})

export const system = createSystem(defaultConfig, config)
