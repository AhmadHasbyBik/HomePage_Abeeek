'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Box } from '@chakra-ui/react'
import { IoLogoWhatsapp } from 'react-icons/io5'
import { useT } from '../lang'

// Floating WhatsApp button that slides in once the hero is scrolled past
const WhatsAppFloat = ({ href }) => {
  const t = useT()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('Chat on WhatsApp', 'Chat via WhatsApp')}
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          style={{
            position: 'fixed',
            right: 'max(16px, env(safe-area-inset-right))',
            bottom: 'max(16px, env(safe-area-inset-bottom))',
            zIndex: 40
          }}
        >
          <Box
            className="wa-float"
            display="flex"
            alignItems="center"
            gap={2}
            h={{ base: '54px', md: '56px' }}
            minW={{ base: '54px', md: 'auto' }}
            px={{ base: 0, md: 5 }}
            justifyContent="center"
            borderRadius="full"
            bg="#25d366"
            color="#0b2e17"
            borderWidth="2px"
            borderColor="ink"
            boxShadow="4px 4px 0 #1f1720"
            fontWeight="bold"
            transition="transform 0.2s, box-shadow 0.2s"
            _hover={{
              transform: 'translate(-2px, -2px)',
              boxShadow: '6px 6px 0 #1f1720'
            }}
          >
            <IoLogoWhatsapp size={26} />
            <Box as="span" display={{ base: 'none', md: 'inline' }}>
              {t('Chat on WhatsApp', 'Chat WhatsApp')}
            </Box>
          </Box>
        </motion.a>
      )}
    </AnimatePresence>
  )
}

export default WhatsAppFloat
