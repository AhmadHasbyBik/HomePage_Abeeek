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
import GameStats from './game-stats'
import useBest from './use-best'

type Status = 'idle' | 'showing' | 'input' | 'wait' | 'over'

const PADS: { name: string; icon: IconType; color: string; tone: number }[] = [
  { name: 'Crown', icon: GiCrown, color: '#d4a72c', tone: 523.25 },
  { name: 'Sword', icon: GiBroadsword, color: '#7f8db3', tone: 392 },
  { name: 'Shield', icon: GiCheckedShield, color: '#2f9e7a', tone: 329.63 },
  { name: 'Dragon', icon: GiDragonHead, color: '#b8323f', tone: 261.63 }
]

const randomPad = () => Math.floor(Math.random() * PADS.length)

export default function RoyalSignals() {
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
  let message = 'Watch the royal signals, then repeat them in order.'
  if (status === 'showing') message = 'Watch closely…'
  if (status === 'input') message = `Your turn · ${step}/${round}`
  if (status === 'wait') message = 'Correct! Next round…'
  if (status === 'over')
    message = `Wrong signal! You completed ${round - 1} ${round - 1 === 1 ? 'round' : 'rounds'}${newBest ? ' · new best 🏆' : ''}`

  return (
    <Box>
      <GameStats
        stats={[
          {
            label: 'Round',
            value: round || '-',
            highlight: status === 'input'
          },
          { label: 'Best', value: best ?? '-' }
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
              key={name}
              type="button"
              aria-label={name}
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
              Start <IoPlay />
            </>
          ) : (
            <>
              {status === 'over' ? 'Play again' : 'Restart'} <IoRefresh />
            </>
          )}
        </Button>
      </Box>
    </Box>
  )
}
