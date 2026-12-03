'use client'

import { AnimatePresence, motion } from 'motion/react'
import { ClientOnly, IconButton, Skeleton } from '@chakra-ui/react'
import { IoMoon, IoSunny } from 'react-icons/io5'
import { useColorMode } from './ui/color-mode'

const ThemeToggleButton = () => {
  const { colorMode, toggleColorMode } = useColorMode()
  const isDark = colorMode === 'dark'

  return (
    <ClientOnly fallback={<Skeleton boxSize="10" borderRadius="full" />}>
      <IconButton
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        borderRadius="full"
        onClick={toggleColorMode}
        overflow="hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={colorMode}
            style={{ display: 'inline-flex' }}
            initial={{ y: -16, rotate: -90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: 16, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {isDark ? <IoSunny /> : <IoMoon />}
          </motion.span>
        </AnimatePresence>
      </IconButton>
    </ClientOnly>
  )
}

export default ThemeToggleButton
