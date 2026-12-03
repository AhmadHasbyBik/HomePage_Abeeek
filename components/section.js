'use client'

import { motion } from 'motion/react'

// Fades its content in once it scrolls into view
const Section = ({
  children,
  delay = 0,
  as = 'section',
  mb = 'clamp(3.5rem, 8vw, 5rem)'
}) => {
  const Tag = motion[as] ?? motion.section
  return (
    <Tag
      initial={{ y: 16, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ marginBottom: mb }}
    >
      {children}
    </Tag>
  )
}

export default Section
