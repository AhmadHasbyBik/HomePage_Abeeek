'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { Box, Button, Flex, IconButton, Text } from '@chakra-ui/react'
import {
  IoChevronBack,
  IoChevronForward,
  IoClose,
  IoLogoWhatsapp
} from 'react-icons/io5'
import { useT } from '../lang'

const slideVariants = {
  enter: dir => ({ x: dir > 0 ? '18%' : '-18%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: dir => ({ x: dir > 0 ? '-18%' : '18%', opacity: 0 })
}

// Full-screen picture viewer: arrows, swipe, keyboard (← → Esc), thumbnails
const Lightbox = ({ title, slides, startIndex = 0, onClose, cta }) => {
  const t = useT()
  const [[index, dir], setState] = useState([startIndex, 0])
  const closeRef = useRef(null)
  const thumbsRef = useRef(null)
  const count = slides.length

  const go = useCallback(
    step => setState(([i]) => [(i + step + count) % count, step]),
    [count]
  )

  // keyboard, scroll lock and focus handling
  useEffect(() => {
    const previous = document.activeElement
    closeRef.current?.focus()
    const html = document.documentElement
    const overflow = html.style.overflow
    html.style.overflow = 'hidden'
    const onKey = e => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      html.style.overflow = overflow
      previous?.focus?.()
    }
  }, [go, onClose])

  // keep the active thumbnail in view
  useEffect(() => {
    const el = thumbsRef.current?.children[index]
    el?.scrollIntoView({
      block: 'nearest',
      inline: 'center',
      behavior: 'smooth'
    })
  }, [index])

  const slide = slides[index]

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t(`${title} gallery`, `Galeri ${title}`)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(18, 12, 18, 0.95)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        color: '#fff7f4'
      }}
      onClick={e => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {/* top bar */}
      <Flex
        align="center"
        gap={3}
        px={{ base: 3, md: 5 }}
        pt="max(12px, env(safe-area-inset-top))"
        pb={2}
      >
        <Box minW={0} flex="1">
          <Text
            fontFamily="heading"
            fontWeight="semibold"
            fontSize={{ base: 'lg', md: 'xl' }}
            truncate
          >
            {title}
          </Text>
          <Text fontSize="xs" opacity={0.7} truncate>
            {index + 1} / {count} · {slide.caption}
          </Text>
        </Box>
        {cta && (
          <Button
            asChild
            size="sm"
            borderRadius="full"
            display={{ base: 'none', sm: 'inline-flex' }}
          >
            <a href={cta.href} target="_blank" rel="noopener noreferrer">
              <IoLogoWhatsapp /> {cta.label}
            </a>
          </Button>
        )}
        <IconButton
          ref={closeRef}
          aria-label={t('Close gallery', 'Tutup galeri')}
          onClick={onClose}
          borderRadius="full"
          variant="outline"
        >
          <IoClose />
        </IconButton>
      </Flex>

      {/* picture */}
      <Box
        position="relative"
        flex="1"
        minH={0}
        mx={{ base: 2, md: 16 }}
        onClick={e => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        {/* shows until the picture on top of it has loaded */}
        <Box
          position="absolute"
          inset={0}
          display="grid"
          placeItems="center"
          pointerEvents="none"
        >
          <Box className="scene-loader" />
        </Box>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={slide.src}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            drag={count > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={(_, { offset, velocity }) => {
              if (offset.x < -60 || velocity.x < -500) go(1)
              else if (offset.x > 60 || velocity.x > 500) go(-1)
            }}
            style={{ position: 'absolute', inset: 0, touchAction: 'pan-y' }}
          >
            <Image
              src={slide.src}
              alt={slide.caption}
              fill
              sizes="100vw"
              draggable={false}
              style={{ objectFit: 'contain', userSelect: 'none' }}
            />
          </motion.div>
        </AnimatePresence>

        {count > 1 && (
          <>
            <IconButton
              aria-label={t('Previous picture', 'Gambar sebelumnya')}
              onClick={() => go(-1)}
              position="absolute"
              left={{ base: 1, md: -14 }}
              top="50%"
              mt={{ base: '-18px', md: '-20px' }}
              borderRadius="full"
              variant="outline"
              size={{ base: 'sm', md: 'md' }}
              zIndex={1}
            >
              <IoChevronBack />
            </IconButton>
            <IconButton
              aria-label={t('Next picture', 'Gambar berikutnya')}
              onClick={() => go(1)}
              position="absolute"
              right={{ base: 1, md: -14 }}
              top="50%"
              mt={{ base: '-18px', md: '-20px' }}
              borderRadius="full"
              variant="outline"
              size={{ base: 'sm', md: 'md' }}
              zIndex={1}
            >
              <IoChevronForward />
            </IconButton>
          </>
        )}
      </Box>

      {/* thumbnails */}
      <Flex
        ref={thumbsRef}
        gap={2}
        px={{ base: 3, md: 5 }}
        pt={3}
        pb="max(14px, env(safe-area-inset-bottom))"
        overflowX="auto"
        justify={{ md: 'center' }}
        css={{
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' }
        }}
      >
        {slides.map((s, i) => (
          <Box
            as="button"
            key={s.src}
            type="button"
            aria-label={t(`View picture ${i + 1}`, `Lihat gambar ${i + 1}`)}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => setState([i, i > index ? 1 : -1])}
            position="relative"
            flexShrink={0}
            w={{ base: '48px', md: '58px' }}
            h={{ base: '48px', md: '58px' }}
            borderRadius="10px"
            overflow="hidden"
            borderWidth="2px"
            borderColor={i === index ? 'brand.300' : 'transparent'}
            opacity={i === index ? 1 : 0.5}
            transition="opacity 0.2s, border-color 0.2s"
            _hover={{ opacity: 1 }}
            cursor="pointer"
          >
            <Image
              src={s.src}
              alt=""
              fill
              sizes="60px"
              style={{ objectFit: 'cover', objectPosition: 'top' }}
            />
          </Box>
        ))}
      </Flex>
    </motion.div>,
    document.body
  )
}

export default Lightbox
