'use client'

import { useState, type MouseEvent } from 'react'
import { Box, Button, Grid, HStack, Text, chakra } from '@chakra-ui/react'
import { GiDragonHead, GiFlyingFlag, GiSpade } from 'react-icons/gi'
import { IoRefresh } from 'react-icons/io5'
import { useT } from '../lang'
import GameStats from './game-stats'
import useBest from './use-best'
import useInterval from '../../lib/use-interval'

type Cell = { dragon: boolean; near: number; open: boolean; flag: boolean }
type Status = 'ready' | 'playing' | 'won' | 'lost'

const SIZE = 8
const DRAGONS = 10
const NUMBER_COLORS = [
  '',
  '#2f9e7a',
  '#3d6fc4',
  '#c8466c',
  '#7d3fb3',
  '#b8323f',
  '#1f8a8a',
  '#1f1720',
  '#6b5a66'
]

const neighbours = (i: number) => {
  const r = Math.floor(i / SIZE)
  const c = i % SIZE
  const out: number[] = []
  for (let dr = -1; dr <= 1; dr++)
    for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue
      const nr = r + dr
      const nc = c + dc
      if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) out.push(nr * SIZE + nc)
    }
  return out
}

const emptyField = (): Cell[] =>
  Array.from({ length: SIZE * SIZE }, () => ({
    dragon: false,
    near: 0,
    open: false,
    flag: false
  }))

// Hide the dragons after the first dig, never on or next to that square
function hideDragons(field: Cell[], first: number): Cell[] {
  const safe = new Set([first, ...neighbours(first)])
  const spots = field.map((_, i) => i).filter(i => !safe.has(i))
  for (let i = spots.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[spots[i], spots[j]] = [spots[j], spots[i]]
  }
  const dragons = new Set(spots.slice(0, DRAGONS))
  return field.map((cell, i) => ({
    ...cell,
    dragon: dragons.has(i),
    near: neighbours(i).filter(n => dragons.has(n)).length
  }))
}

// Open a square; empty squares open their neighbours too
function dig(field: Cell[], start: number): Cell[] {
  const next = field.map(c => ({ ...c }))
  const queue = [start]
  while (queue.length) {
    const i = queue.pop() as number
    const cell = next[i]
    if (cell.open || cell.flag) continue
    cell.open = true
    if (!cell.dragon && cell.near === 0) queue.push(...neighbours(i))
  }
  return next
}

export default function DragonHunt() {
  const t = useT()
  const [field, setField] = useState<Cell[]>(emptyField)
  const [status, setStatus] = useState<Status>('ready')
  const [mode, setMode] = useState<'dig' | 'flag'>('dig')
  const [seconds, setSeconds] = useState(0)
  const [lastHit, setLastHit] = useState<number | null>(null)
  const [best, submitBest] = useBest('dragon-hunt-best', true)
  const [newBest, setNewBest] = useState(false)

  useInterval(() => setSeconds(s => s + 1), status === 'playing' ? 1000 : null)

  const over = status === 'won' || status === 'lost'
  const flags = field.filter(c => c.flag).length

  const toggleFlag = (i: number) => {
    if (over || field[i].open) return
    setField(f => f.map((c, k) => (k === i ? { ...c, flag: !c.flag } : c)))
  }

  const open = (i: number) => {
    if (over) return
    if (mode === 'flag') return toggleFlag(i)
    if (field[i].flag || field[i].open) return

    const base = status === 'ready' ? hideDragons(field, i) : field
    if (status === 'ready') setStatus('playing')

    if (base[i].dragon) {
      setLastHit(i)
      setField(base.map(c => (c.dragon ? { ...c, open: true } : c)))
      setStatus('lost')
      return
    }
    const next = dig(base, i)
    setField(next)
    if (next.filter(c => c.open).length === SIZE * SIZE - DRAGONS) {
      setStatus('won')
      setField(next.map(c => (c.dragon ? { ...c, flag: true } : c)))
      setNewBest(submitBest(Math.max(1, seconds)))
    }
  }

  const onRightClick = (e: MouseEvent, i: number) => {
    e.preventDefault()
    toggleFlag(i)
  }

  const reset = () => {
    setField(emptyField())
    setStatus('ready')
    setSeconds(0)
    setLastHit(null)
    setNewBest(false)
  }

  let message = t(
    'Clear the meadow without waking a dragon. Numbers count dragons nearby.',
    'Bersihkan padang rumput tanpa membangunkan naga. Angka menunjukkan jumlah naga di sekitarnya.'
  )
  if (status === 'playing')
    message =
      mode === 'dig'
        ? t(
            'Dig mode · switch to flag mode to mark dragons',
            'Mode gali · ganti ke mode bendera untuk menandai naga'
          )
        : t(
            'Flag mode · tap a square to mark a dragon',
            'Mode bendera · ketuk kotak untuk menandai naga'
          )
  if (status === 'won')
    message =
      t(
        `All dragons found in ${seconds}s!`,
        `Semua naga ditemukan dalam ${seconds} detik!`
      ) + (newBest ? t(' New best 🏆', ' Rekor baru 🏆') : ' 🎉')
  if (status === 'lost')
    message = t(
      'A dragon woke up! Try another hunt.',
      'Seekor naga terbangun! Coba berburu lagi.'
    )

  return (
    <Box>
      <GameStats
        stats={[
          { label: t('Dragons', 'Naga'), value: DRAGONS - flags },
          { label: t('Time', 'Waktu'), value: `${seconds}s` },
          { label: t('Best', 'Terbaik'), value: best ? `${best}s` : '-' }
        ]}
      />

      <Text textAlign="center" fontWeight="semibold" mb={3} aria-live="polite">
        {message}
      </Text>

      <HStack justify="center" gap={2} mb={4}>
        <Button
          size="sm"
          borderRadius="full"
          variant={mode === 'dig' ? 'solid' : 'outline'}
          onClick={() => setMode('dig')}
          aria-pressed={mode === 'dig'}
        >
          <GiSpade /> {t('Dig', 'Gali')}
        </Button>
        <Button
          size="sm"
          borderRadius="full"
          variant={mode === 'flag' ? 'solid' : 'outline'}
          onClick={() => setMode('flag')}
          aria-pressed={mode === 'flag'}
        >
          <GiFlyingFlag /> {t('Flag', 'Bendera')}
        </Button>
      </HStack>

      <Grid
        templateColumns={`repeat(${SIZE}, 1fr)`}
        gap={{ base: 1, sm: 1.5 }}
        maxW="380px"
        mx="auto"
        css={{ touchAction: 'manipulation' }}
      >
        {field.map((cell, i) => {
          const shown = cell.open
          return (
            <chakra.button
              key={i}
              type="button"
              aria-label={
                shown
                  ? cell.dragon
                    ? t('Dragon', 'Naga')
                    : cell.near
                      ? t(
                          `${cell.near} dragons nearby`,
                          `${cell.near} naga di sekitar`
                        )
                      : t('Empty', 'Kosong')
                  : cell.flag
                    ? t('Flagged square', 'Kotak bertanda')
                    : t('Hidden square', 'Kotak tertutup')
              }
              onClick={() => open(i)}
              onContextMenu={e => onRightClick(e, i)}
              aspectRatio={1}
              display="grid"
              placeItems="center"
              borderRadius="md"
              borderWidth={shown ? '1px' : '2px'}
              borderColor={shown ? 'border.card' : 'border.ink'}
              bg={
                shown ? (i === lastHit ? 'dragon' : 'bg.card') : 'brand.muted'
              }
              boxShadow={
                shown ? 'none' : '2px 2px 0 var(--chakra-colors-border-ink)'
              }
              fontFamily="heading"
              fontWeight="bold"
              fontSize={{ base: 'md', sm: 'lg' }}
              color={
                shown && !cell.dragon ? NUMBER_COLORS[cell.near] : undefined
              }
              cursor={over || shown ? 'default' : 'pointer'}
              transition="background 0.15s"
              _hover={!over && !shown ? { bg: 'brand.emphasized' } : undefined}
              _focusVisible={{
                outline: '2px solid',
                outlineColor: 'brand.focusRing'
              }}
            >
              {shown && cell.dragon && (
                <Box color={i === lastHit ? '#fff' : 'dragon'}>
                  <GiDragonHead size={18} />
                </Box>
              )}
              {shown && !cell.dragon && cell.near > 0 && cell.near}
              {!shown && cell.flag && (
                <Box color="brand.fg">
                  <GiFlyingFlag size={16} />
                </Box>
              )}
            </chakra.button>
          )
        })}
      </Grid>

      <Box display="flex" justifyContent="center" mt={5}>
        <Button onClick={reset} borderRadius="full">
          {t('New hunt', 'Berburu lagi')} <IoRefresh />
        </Button>
      </Box>
    </Box>
  )
}
