'use client'

import { motion } from 'motion/react'

// Re-mounted on every navigation, so each page fades in.
export default function Template({ children }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      style={{ position: 'relative' }}
    >
      {children}
    </motion.article>
  )
}
