'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { Box, Button, Flex, IconButton, Text } from '@chakra-ui/react'
import { IoMusicalNotes, IoVolumeMute } from 'react-icons/io5'
import { useLang, useT } from './lang'
import catIcon from '../public/knight-cat-icon.png'

const TRACK = '/audio/got_music.mp3'
const VOLUME = 0.4
const FADE_MS = 600
// set once the visitor has answered the sound prompt during this visit
const ASKED_KEY = 'music-asked'

const COPY = {
  en: {
    title: 'Sound on?',
    text: 'A little royal tune can play while you explore the kingdom.',
    yes: 'Play music',
    no: 'Keep it quiet',
    hint: 'You can change this any time with the music button up top.'
  },
  id: {
    title: 'Nyalakan musik?',
    text: 'Musik latar bernuansa kerajaan bisa menemani Anda menjelajah.',
    yes: 'Nyalakan',
    no: 'Biarkan senyap',
    hint: 'Bisa diubah kapan saja lewat tombol musik di atas.'
  }
}

// Ramp the volume instead of starting/stopping abruptly
const fade = (audio, frameRef, target) => {
  cancelAnimationFrame(frameRef.current)
  const from = audio.volume
  const start = performance.now()
  const step = now => {
    // rAF time can be a hair earlier than `start`, so clamp both ends
    const k = Math.min(1, Math.max(0, (now - start) / FADE_MS))
    audio.volume = Math.min(1, Math.max(0, from + (target - from) * k))
    if (k < 1) frameRef.current = requestAnimationFrame(step)
  }
  frameRef.current = requestAnimationFrame(step)
}

const Notes = () =>
  [0, 1, 2].map(i => (
    <motion.span
      key={i}
      aria-hidden="true"
      initial={{ opacity: 0, y: 0, x: 0 }}
      animate={{
        opacity: [0, 1, 0],
        y: -46,
        x: [0, i % 2 ? 10 : -10, 0],
        rotate: i % 2 ? 14 : -14
      }}
      transition={{
        duration: 2.4,
        delay: 0.4 + i * 0.7,
        repeat: Infinity,
        ease: 'easeOut'
      }}
      style={{
        position: 'absolute',
        top: 6,
        left: `${30 + i * 22}%`,
        color: 'var(--chakra-colors-brand-fg)',
        fontSize: 18
      }}
    >
      {i === 1 ? '♫' : '♪'}
    </motion.span>
  ))

// Welcome card asking whether to play the background music
const SoundPrompt = ({ lang, onYes, onNo }) => {
  const cardRef = useRef(null)
  const t = COPY[lang]

  useEffect(() => {
    // focus the card, not "Play music": pressing Space or Enter to scroll must
    // not start the tune by accident
    cardRef.current?.focus({ preventScroll: true })
    const onKey = e => e.key === 'Escape' && onNo()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onNo])

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { delay: 0.1 } }}
      transition={{ duration: 0.3 }}
      onClick={e => e.target === e.currentTarget && onNo()}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        display: 'grid',
        placeItems: 'center',
        padding: 16,
        background: 'rgba(31, 23, 32, 0.45)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)'
      }}
    >
      <motion.div
        ref={cardRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sound-prompt-title"
        lang={lang}
        initial={{ opacity: 0, y: 40, scale: 0.85, rotate: -3 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
        exit={{ opacity: 0, y: 24, scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        style={{ width: '100%', maxWidth: 380, outline: 'none' }}
      >
        <Box
          position="relative"
          bg="bg.card"
          borderWidth="2px"
          borderColor="border.ink"
          borderRadius="24px"
          boxShadow="cardHover"
          px={{ base: 6, md: 7 }}
          pt={14}
          pb={6}
          textAlign="center"
        >
          {/* the knight cat, bobbing to the beat */}
          <Box
            position="absolute"
            top="-44px"
            left="50%"
            transform="translateX(-50%)"
            boxSize="88px"
          >
            <Notes />
            <motion.div
              animate={{ rotate: [-6, 6, -6], y: [0, -4, 0] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              style={{ width: '100%', height: '100%' }}
            >
              <Box
                w="full"
                h="full"
                borderRadius="full"
                overflow="hidden"
                borderWidth="2px"
                borderColor="border.ink"
                bg="brand.solid"
                boxShadow="chip"
              >
                <Image
                  src={catIcon}
                  alt=""
                  width={88}
                  height={88}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
            </motion.div>
          </Box>

          <Text
            id="sound-prompt-title"
            fontFamily="heading"
            fontWeight="semibold"
            fontSize="3xl"
            letterSpacing="-0.03em"
            lineHeight="1.1"
          >
            {t.title}
          </Text>
          <Text mt={2} color="fg.soft" lineHeight="1.6">
            {t.text}
          </Text>

          <Flex
            className="eq eq-big"
            justify="center"
            mx="auto"
            my={5}
            color="brand.fg"
            aria-hidden="true"
          >
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} style={{ animationDelay: `${-i * 0.17}s` }} />
            ))}
          </Flex>

          <Flex direction="column" gap={2.5}>
            <Button size="lg" borderRadius="full" onClick={onYes}>
              <IoMusicalNotes /> {t.yes}
            </Button>
            <Button
              size="lg"
              variant="outline"
              borderRadius="full"
              onClick={onNo}
            >
              <IoVolumeMute /> {t.no}
            </Button>
          </Flex>
          <Text mt={4} fontSize="xs" color="fg.soft">
            {t.hint}
          </Text>
        </Box>
      </motion.div>
    </motion.div>,
    document.body
  )
}

// The player outlives the button: switching language rebuilds the navbar, and
// the tune should carry on through it
const player = {
  audio: null,
  frame: { current: 0 },
  stopTimer: 0,
  // true only between the visitor turning the music on and it stopping
  wanted: false,
  // where to pick the tune up again
  position: 0
}

// Unload the track once it stops. A merely paused one stays in the system's
// "now playing" slot, where a phone, headset or media key can resume it later
// without anyone touching the site.
const release = () => {
  const { audio } = player
  clearTimeout(player.stopTimer)
  cancelAnimationFrame(player.frame.current)
  player.wanted = false
  if (!audio.getAttribute('src')) return
  player.position = audio.currentTime
  audio.pause()
  audio.removeAttribute('src')
  audio.load()
}

const getAudio = () => {
  if (!player.audio) {
    const audio = new Audio()
    audio.preload = 'none'
    audio.loop = true
    audio.volume = 0
    // paused from outside (a call, the lock screen, unplugged headphones):
    // stay off until the visitor presses the button again
    audio.addEventListener('pause', () => audio.paused && release())
    player.audio = audio
  }
  return player.audio
}

// Background music, off until the visitor turns it on. On the first page of
// a visit a small card asks whether to play it; the answer is kept for the
// rest of the visit, and the navbar button toggles it at any time.
const MusicButton = () => {
  const lang = useLang()
  const t = useT()
  const label = playing =>
    playing ? t('Pause music', 'Jeda musik') : t('Play music', 'Putar musik')
  const [playing, setPlaying] = useState(() => player.wanted)
  const [asking, setAsking] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(ASKED_KEY) === '1') return
    const timer = setTimeout(() => setAsking(true), 700)
    return () => clearTimeout(timer)
  }, [])

  // Keep the icon right when something outside the site stops the music
  useEffect(() => {
    const audio = getAudio()
    const onPause = () => setPlaying(player.wanted)
    audio.addEventListener('pause', onPause)
    return () => audio.removeEventListener('pause', onPause)
  }, [])

  const play = useCallback(() => {
    const audio = getAudio()
    clearTimeout(player.stopTimer)
    if (!audio.getAttribute('src')) {
      audio.src = TRACK
      audio.currentTime = player.position
    }
    if (audio.paused) audio.volume = 0
    player.wanted = true
    setPlaying(true)
    // called straight from a click, so browsers (iOS included) allow sound
    audio
      .play()
      .then(() => player.wanted && fade(audio, player.frame, VOLUME))
      .catch(err => {
        // turned off again before it had loaded
        if (err.name === 'AbortError') return
        console.warn('Music could not start:', err)
        release()
        setPlaying(false)
      })
  }, [])

  const stop = useCallback(() => {
    player.wanted = false
    setPlaying(false)
    fade(getAudio(), player.frame, 0)
    // stop on a timer so it happens even if animation frames are slow
    clearTimeout(player.stopTimer)
    player.stopTimer = setTimeout(release, FADE_MS)
  }, [])

  const answer = useCallback(
    yes => {
      sessionStorage.setItem(ASKED_KEY, '1')
      setAsking(false)
      if (yes) play()
    },
    [play]
  )
  const onYes = useCallback(() => answer(true), [answer])
  const onNo = useCallback(() => answer(false), [answer])

  return (
    <>
      <IconButton
        aria-label={label(playing)}
        aria-pressed={playing}
        title={label(playing)}
        variant="ghost"
        color={playing ? 'brand.fg' : 'fg.page'}
        borderRadius="full"
        onClick={() => {
          if (asking) answer(!playing)
          else if (playing) stop()
          else play()
        }}
      >
        {playing ? (
          <Box as="span" className="eq" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </Box>
        ) : (
          <IoMusicalNotes />
        )}
      </IconButton>

      <AnimatePresence>
        {asking && <SoundPrompt lang={lang} onYes={onYes} onNo={onNo} />}
      </AnimatePresence>
    </>
  )
}

export default MusicButton
