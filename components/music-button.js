'use client'

import { useEffect, useRef, useState } from 'react'
import { Box, IconButton } from '@chakra-ui/react'
import { IoMusicalNotes } from 'react-icons/io5'

const TRACK = '/audio/got_music.mp3'
const VOLUME = 0.4
const FADE_MS = 600
const MUTE_KEY = 'music-muted'
// every input that browsers accept as "the visitor interacted"
const GESTURES = [
  'pointerdown',
  'pointerup',
  'mousedown',
  'click',
  'touchend',
  'keydown'
]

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

// Background music, on by default. It tries to start as soon as the page
// loads; browsers block sound until the visitor interacts with the page, so
// when autoplay is refused it starts on the very first tap/click/key press
// anywhere. Pausing only lasts for the current visit.
const MusicButton = () => {
  const audioRef = useRef(null)
  const buttonRef = useRef(null)
  const frameRef = useRef(0)
  const stopRef = useRef(0)
  const wantRef = useRef(false)
  const [playing, setPlaying] = useState(false)
  // true while the browser is still waiting for a first interaction
  const [waiting, setWaiting] = useState(false)

  useEffect(() => {
    const audio = new Audio(TRACK)
    audio.loop = true
    audio.volume = 0
    audioRef.current = audio
    // timers live in refs; keep the ref objects for the cleanup below
    const frames = frameRef
    const stops = stopRef

    const removeGestures = () =>
      GESTURES.forEach(type =>
        window.removeEventListener(type, onGesture, true)
      )

    const tryPlay = () =>
      audio
        .play()
        .then(() => {
          if (!wantRef.current) return audio.pause()
          removeGestures()
          setWaiting(false)
          setPlaying(true)
          fade(audio, frameRef, VOLUME)
        })
        .catch(() => {
          // blocked until the visitor interacts; the gesture listeners retry
          if (wantRef.current) setWaiting(true)
        })

    function onGesture(event) {
      // a click on the music button itself is handled by its own toggle
      if (buttonRef.current?.contains(event.target)) return
      if (wantRef.current) tryPlay()
    }

    // older versions remembered a pause forever; forget that
    localStorage.removeItem(MUTE_KEY)
    if (sessionStorage.getItem(MUTE_KEY) !== '1') {
      wantRef.current = true
      GESTURES.forEach(type => window.addEventListener(type, onGesture, true))
      tryPlay()
    }

    return () => {
      removeGestures()
      cancelAnimationFrame(frames.current)
      clearTimeout(stops.current)
      audio.pause()
      audio.removeAttribute('src')
      audioRef.current = null
    }
  }, [])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    clearTimeout(stopRef.current)
    if (!playing) {
      wantRef.current = true
      sessionStorage.removeItem(MUTE_KEY)
      setWaiting(false)
      setPlaying(true)
      if (audio.paused) audio.volume = 0
      audio
        .play()
        .then(() => fade(audio, frameRef, VOLUME))
        .catch(err => {
          console.warn('Music could not start:', err)
          setPlaying(false)
        })
    } else {
      wantRef.current = false
      sessionStorage.setItem(MUTE_KEY, '1')
      setPlaying(false)
      fade(audio, frameRef, 0)
      // pause on a timer so it happens even if animation frames are slow
      stopRef.current = setTimeout(() => audio.pause(), FADE_MS)
    }
  }

  return (
    <IconButton
      ref={buttonRef}
      aria-label={playing ? 'Pause music' : 'Play music'}
      aria-pressed={playing}
      title={playing ? 'Pause music' : 'Play music'}
      variant={playing ? 'solid' : 'outline'}
      borderRadius="full"
      onClick={toggle}
      className={waiting && !playing ? 'music-waiting' : undefined}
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
  )
}

export default MusicButton
