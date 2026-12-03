import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'

// "Royal storybook" theme, taken from the knight-cat picture: rose-pink sky
// (#F5A8BC = brand.300), ink outlines, a silver crown with an emerald gem,
// and a red dragon.
const INK = '#1f1720'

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
      color: INK
    }
  },
  theme: {
    tokens: {
      fonts: {
        heading: { value: 'var(--font-display), Georgia, serif' },
        body: { value: 'var(--font-sans), system-ui, sans-serif' },
        mono: { value: 'var(--font-mono), ui-monospace, monospace' }
      },
      colors: {
        brand: {
          50: { value: '#fff4f7' },
          100: { value: '#fde6ed' },
          200: { value: '#fbcbd8' },
          300: { value: '#f5a8bc' },
          400: { value: '#ee86a0' },
          500: { value: '#e06386' },
          600: { value: '#c8466c' },
          700: { value: '#a53457' },
          800: { value: '#842b48' },
          900: { value: '#6c273f' },
          950: { value: '#3d1121' }
        },
        ink: { value: INK },
        emerald: { value: '#2f9e7a' },
        gold: { value: '#d4a72c' },
        dragon: { value: '#b8323f' }
      }
    },
    semanticTokens: {
      colors: {
        brand: {
          solid: { value: '{colors.brand.300}' },
          contrast: { value: INK },
          fg: {
            value: { _light: '{colors.brand.700}', _dark: '{colors.brand.300}' }
          },
          muted: {
            value: { _light: '{colors.brand.200}', _dark: '{colors.brand.800}' }
          },
          subtle: {
            value: {
              _light: '{colors.brand.100}',
              _dark: 'rgba(245,168,188,0.12)'
            }
          },
          emphasized: {
            value: { _light: '{colors.brand.300}', _dark: '{colors.brand.700}' }
          },
          focusRing: {
            value: { _light: '{colors.brand.600}', _dark: '{colors.brand.300}' }
          },
          border: { value: { _light: INK, _dark: '{colors.brand.300}' } }
        },
        bg: {
          page: { value: { _light: '#fff7f4', _dark: '#150e16' } },
          card: { value: { _light: '#fffdfb', _dark: '#1f1520' } },
          nav: { value: { _light: '#fffdfb', _dark: '#1f1520' } },
          hero: { value: { _light: '{colors.brand.300}', _dark: '#2c1826' } },
          inverse: { value: { _light: INK, _dark: '{colors.brand.300}' } }
        },
        fg: {
          page: { value: { _light: INK, _dark: '#f6ecef' } },
          soft: { value: { _light: '#6b5a66', _dark: '#b9a7b3' } },
          inverse: { value: { _light: '#fff7f4', _dark: INK } }
        },
        border: {
          // strong storybook outline
          ink: { value: { _light: INK, _dark: '#6e4a5f' } },
          // quiet dividers inside cards
          card: {
            value: {
              _light: 'rgba(31,23,32,0.14)',
              _dark: 'rgba(255,255,255,0.1)'
            }
          }
        }
      },
      shadows: {
        card: {
          value: { _light: `4px 4px 0 ${INK}`, _dark: '4px 4px 0 #6c273f' }
        },
        cardHover: {
          value: { _light: `7px 7px 0 ${INK}`, _dark: '7px 7px 0 #a53457' }
        },
        chip: {
          value: { _light: `2px 2px 0 ${INK}`, _dark: '2px 2px 0 #6c273f' }
        }
      }
    },
    recipes: {
      button: {
        base: {
          fontWeight: 'semibold'
        },
        variants: {
          variant: {
            solid: {
              borderWidth: '2px',
              borderColor: 'border.ink',
              boxShadow: 'chip',
              _hover: {
                bg: 'brand.400',
                transform: 'translate(-1px, -1px)',
                boxShadow: 'card'
              },
              _active: { transform: 'translate(2px, 2px)', boxShadow: 'none' }
            },
            outline: {
              borderWidth: '2px',
              borderColor: 'border.ink',
              color: 'fg.page',
              bg: 'bg.card',
              boxShadow: 'chip',
              _hover: {
                bg: 'brand.subtle',
                transform: 'translate(-1px, -1px)',
                boxShadow: 'card'
              },
              _active: { transform: 'translate(2px, 2px)', boxShadow: 'none' }
            }
          }
        }
      }
    }
  }
})

export const system = createSystem(defaultConfig, config)
