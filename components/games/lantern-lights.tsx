'use client'

import { useEffect, useState } from 'react'
import { Box, Button, Grid, Text, chakra } from '@chakra-ui/react'
import { GiLantern } from 'react-icons/gi'
import { IoRefresh, IoReturnUpBack } from 'react-icons/io5'
import { useT } from '../lang'
import GameStats from './game-stats'

const SIZE = 5
const CELLS = SIZE * SIZE
const SOLVED_KEY = 'lanterns-solved'

// Pressing a lantern flips it and its four neighbours
function press(lit: boolean[], i: number) {
  const next = [...lit]
  const r = Math.floor(i / SIZE)
  const c = i % SIZE
  for (const [dr, dc] of [
    [0, 0],
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1]
  ]) {
    const nr = r + dr
    const nc = c + dc
    if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE)
      next[nr * SIZE + nc] = !next[nr * SIZE + nc]
  }
  return next
}

// Start from a fully lit board and scramble it, so it is always solvable
function newPuzzle(): boolean[] {
  let lit: boolean[] = Array(CELLS).fill(true)
  while (lit.every(Boolean)) {
    lit = Array(CELLS).fill(true)
    const presses = new Set<number>()
    while (presses.size < 7) presses.add(Math.floor(Math.random() * CELLS))
    presses.forEach(i => (lit = press(lit, i)))
  }
  return lit
}

// A fixed first board for the server render; replaced after mounting
const FIRST = [6, 12, 18].reduce(
  (lit, i) => press(lit, i),
  Array(CELLS).fill(true) as boolean[]
)

export default function LanternLights() {
  const t = useT()
  const [start, setStart] = useState<boolean[]>(FIRST)
  const [lit, setLit] = useState<boolean[]>(FIRST)
  const [moves, setMoves] = useState(0)
  const [solved, setSolved] = useState(0)

  useEffect(() => {
    const puzzle = newPuzzle()
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStart(puzzle)
    setLit(puzzle)
    setSolved(Number(localStorage.getItem(SOLVED_KEY)) || 0)
  }, [])

  const won = lit.every(Boolean)
  const count = lit.filter(Boolean).length

  const tap = (i: number) => {
    if (won) return
    const next = press(lit, i)
    setLit(next)
    setMoves(m => m + 1)
    if (next.every(Boolean)) {
      const total = solved + 1
      setSolved(total)
      localStorage.setItem(SOLVED_KEY, String(total))
    }
  }

  const fresh = () => {
    const puzzle = newPuzzle()
    setStart(puzzle)
    setLit(puzzle)
    setMoves(0)
  }

  const retry = () => {
    setLit(start)
    setMoves(0)
  }

  return (
    <Box>
      <GameStats
        stats={[
          { label: t('Moves', 'Langkah'), value: moves },
          {
            label: t('Lit', 'Menyala'),
            value: `${count}/${CELLS}`,
            highlight: won
          },
          { label: t('Solved', 'Selesai'), value: solved }
        ]}
      />

      <Text textAlign="center" fontWeight="semibold" mb={4} aria-live="polite">
        {won
          ? t(
              `The castle is aglow! Solved in ${moves} moves ✨`,
              `Kastel bercahaya! Selesai dalam ${moves} langkah ✨`
            )
          : t(
              'Light every lantern. Each tap flips a lantern and its neighbours.',
              'Nyalakan semua lentera. Tiap ketukan membalik lentera itu dan tetangganya.'
            )}
      </Text>

      <Grid
        templateColumns={`repeat(${SIZE}, 1fr)`}
        gap={{ base: 2, sm: 2.5 }}
        maxW="340px"
        mx="auto"
        css={{ touchAction: 'manipulation' }}
      >
        {lit.map((on, i) => (
          <chakra.button
            key={i}
            type="button"
            aria-label={`${t('Lantern', 'Lentera')} ${i + 1}, ${on ? t('lit', 'menyala') : t('dark', 'padam')}`}
            aria-pressed={on}
            onClick={() => tap(i)}
            aspectRatio={1}
            display="grid"
            placeItems="center"
            borderRadius="xl"
            borderWidth="2px"
            borderColor="border.ink"
            bg={on ? '#ffd36e' : 'bg.card'}
            color={on ? '#7a4a00' : 'fg.soft'}
            boxShadow={
              on
                ? '0 0 18px 2px rgba(255, 196, 80, 0.55), 2px 2px 0 #1f1720'
                : 'chip'
            }
            opacity={on ? 1 : 0.75}
            transition="all 0.18s"
            cursor={won ? 'default' : 'pointer'}
            _hover={!won ? { transform: 'translate(-1px, -1px)' } : undefined}
            _focusVisible={{
              outline: '2px solid',
              outlineColor: 'brand.focusRing'
            }}
          >
            <GiLantern size="58%" />
          </chakra.button>
        ))}
      </Grid>

      <Box
        display="flex"
        justifyContent="center"
        gap={3}
        mt={5}
        flexWrap="wrap"
      >
        <Button onClick={fresh} borderRadius="full">
          {t('New puzzle', 'Teka-teki baru')} <IoRefresh />
        </Button>
        <Button onClick={retry} variant="outline" borderRadius="full">
          <IoReturnUpBack /> {t('Retry', 'Ulangi')}
        </Button>
      </Box>
    </Box>
  )
}
