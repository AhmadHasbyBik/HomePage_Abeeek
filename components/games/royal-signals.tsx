'use client'

import { useEffect, useRef, useState } from 'react'
import { Box, Button, Grid, Text, chakra } from '@chakra-ui/react'
import {
  GiBroadsword,
  GiCheckedShield,
  GiCrown,
  GiDragonHead
} from 'react-icons/gi'
import { IoPlay, IoRefresh } from 'react-icons/io5'
import type { IconType } from 'react-icons'
import { useT } from '../lang'
import GameStats from './game-stats'
import useBest from './use-best'

type Status = 'idle' | 'showing' | 'input' | 'wait' | 'over'

const PADS: {
  name: [en: string, id: string]
  icon: IconType
  color: string
  tone: number
}[] = [
  { name: ['Crown', 'Mahkota'], icon: GiCrown, color: '#d4a72c', tone: 523.25 },
  {
    name: ['Sword', 'Pedang'],
    icon: GiBroadsword,
    color: '#7f8db3',
    tone: 392
  },
  {
    name: ['Shield', 'Perisai'],
    icon: GiCheckedShield,
    color: '#2f9e7a',
    tone: 329.63
  },
  {
    name: ['Dragon', 'Naga'],
    icon: GiDragonHead,
    color: '#b8323f',
    tone: 261.63
  }
]

const randomPad = () => Math.floor(Math.random() * PADS.length)

export default function RoyalSignals() {
  const t = useT()
  const [status, setStatus] = useState<Status>('idle')
  const [sequence, setSequence] = useState<number[]>([])
  const [step, setStep] = useState(0)
  const [lit, setLit] = useState<number | null>(null)
  const [best, submitBest] = useBest('signals-best')
  const [newBest, setNewBest] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const audio = useRef<AudioContext | null>(null)

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms))
  }
  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const beep = (freq: number, ms = 220, type: OscillatorType = 'triangle') => {
    const ctx = audio.current
    if (!ctx) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000)
    osc.connect(gain).connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + ms / 1000 + 0.05)
  }

  // Play the sequence back, a little faster every round
  useEffect(() => {
    if (status !== 'showing') return
    const gap = Math.max(330, 650 - sequence.length * 25)
    sequence.forEach((pad, i) => {
      later(
        () => {
          setLit(pad)
          beep(PADS[pad].tone, gap * 0.6)
        },
        500 + i * gap
      )
      later(() => setLit(null), 500 + i * gap + gap * 0.6)
    })
    later(
      () => {
        setStep(0)
        setStatus('input')
      },
      500 + sequence.length * gap
    )
    return clearTimers
  }, [status, sequence])

  useEffect(() => () => clearTimers(), [])

  const start = () => {
    clearTimers()
    if (!audio.current && typeof window !== 'undefined' && window.AudioContext)
      audio.current = new AudioContext()
    audio.current?.resume()
    setNewBest(false)
    setLit(null)
    setSequence([randomPad()])
    setStatus('showing')
  }

  const press = (pad: number) => {
    if (status !== 'input') return
    setLit(pad)
    later(() => setLit(l => (l === pad ? null : l)), 180)

    if (sequence[step] !== pad) {
      beep(110, 500, 'sawtooth')
      setStatus('over')
      setNewBest(submitBest(sequence.length - 1))
      return
    }
    beep(PADS[pad].tone)
    if (step + 1 === sequence.length) {
      setStatus('wait')
      later(() => {
        setSequence(s => [...s, randomPad()])
        setStatus('showing')
      }, 700)
    } else {
      setStep(step + 1)
    }
  }

  const round = sequence.length
  let message = t(
    'Watch the royal signals, then repeat them in order.',
    'Perhatikan sinyal kerajaan, lalu ulangi sesuai urutan.'
  )
  if (status === 'showing')
    message = t('Watch closely…', 'Perhatikan baik-baik…')
  if (status === 'input')
    message = `${t('Your turn', 'Giliran Anda')} · ${step}/${round}`
  if (status === 'wait')
    message = t('Correct! Next round…', 'Benar! Ronde berikutnya…')
  if (status === 'over')
    message =
      t(
        `Wrong signal! You completed ${round - 1} ${round - 1 === 1 ? 'round' : 'rounds'}`,
        `Sinyal salah! Anda menyelesaikan ${round - 1} ronde`
      ) + (newBest ? t(' · new best 🏆', ' · rekor baru 🏆') : '')

  return (
    <Box>
      <GameStats
        stats={[
          {
            label: t('Round', 'Ronde'),
            value: round || '-',
            highlight: status === 'input'
          },
          { label: t('Best', 'Terbaik'), value: best ?? '-' }
        ]}
      />

      <Text textAlign="center" fontWeight="semibold" mb={4} aria-live="polite">
        {message}
      </Text>

      <Grid
        templateColumns="repeat(2, 1fr)"
        gap={{ base: 3, sm: 4 }}
        maxW="340px"
        mx="auto"
      >
        {PADS.map(({ name, icon: PadIcon, color }, i) => {
          const on = lit === i
          return (
            <chakra.button
              key={name[0]}
              type="button"
              aria-label={t(...name)}
              data-lit={on || undefined}
              onClick={() => press(i)}
              aspectRatio={1}
              display="grid"
              placeItems="center"
              borderRadius="3xl"
              borderWidth="2px"
              borderColor="border.ink"
              bg={on ? color : 'bg.card'}
              color={on ? '#fff' : color}
              boxShadow={
                on ? `0 0 0 6px ${color}55, 3px 3px 0 #1f1720` : 'chip'
              }
              transform={on ? 'scale(0.96)' : undefined}
              transition="all 0.12s"
              cursor={status === 'input' ? 'pointer' : 'default'}
              _focusVisible={{
                outline: '2px solid',
                outlineColor: 'brand.focusRing'
              }}
            >
              <PadIcon size="48%" />
            </chakra.button>
          )
        })}
      </Grid>

      <Box display="flex" justifyContent="center" mt={5}>
        <Button onClick={start} borderRadius="full">
          {status === 'idle' ? (
            <>
              {t('Start', 'Mulai')} <IoPlay />
            </>
          ) : (
            <>
              {status === 'over'
                ? t('Play again', 'Main lagi')
                : t('Restart', 'Ulangi')}{' '}
              <IoRefresh />
            </>
          )}
        </Button>
      </Box>
    </Box>
  )
}
