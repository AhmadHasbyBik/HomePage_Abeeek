'use client'

import { useTheme } from 'next-themes'

export function useColorMode() {
  const { resolvedTheme, setTheme, forcedTheme } = useTheme()
  const colorMode = forcedTheme || resolvedTheme
  const toggleColorMode = () =>
    setTheme(colorMode === 'dark' ? 'light' : 'dark')
  return { colorMode, setColorMode: setTheme, toggleColorMode }
}
