'use client'

import { useState } from 'react'
import { Box, Button, Grid, Text, chakra } from '@chakra-ui/react'
import { IoRefresh } from 'react-icons/io5'
import { useT } from '../lang'
import GameStats from './game-stats'

type Mark = 'X' | 'O'
type Cell = Mark | null

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

function findWinner(cells: Cell[]): { mark: Mark; line: number[] } | null {
  for (const line of LINES) {
    const [a, b, c] = line
    const mark = cells[a]
    if (mark && mark === cells[b] && mark === cells[c]) return { mark, line }
  }
  return null
}

const MARK_COLOR: Record<Mark, { base: string; _dark: string }> = {
  X: { base: 'brand.600', _dark: 'brand.400' },
  O: { base: 'emerald', _dark: '#5fd1a8' }
}

export default function Board() {
  const t = useT()
  const [cells, setCells] = useState<Cell[]>(() => Array(9).fill(null))
  const [round, setRound] = useState(0)
  // The starting player alternates every round (X starts the first one)
  const [current, setCurrent] = useState<Mark>('X')
  const [score, setScore] = useState({ X: 0, O: 0, draw: 0 })

  const winner = findWinner(cells)
  const isDraw = !winner && cells.every(Boolean)
  const finished = Boolean(winner) || isDraw

  const play = (index: number) => {
    if (finished || cells[index]) return
    const next = cells.map((v, i) => (i === index ? current : v))
    setCells(next)

    const result = findWinner(next)
    if (result) {
      setScore(s => ({ ...s, [result.mark]: s[result.mark] + 1 }))
    } else if (next.every(Boolean)) {
      setScore(s => ({ ...s, draw: s.draw + 1 }))
    } else {
      setCurrent(current === 'X' ? 'O' : 'X')
    }
  }

  const nextRound = () => {
    const nextRoundNumber = round + 1
    setRound(nextRoundNumber)
    setCells(Array(9).fill(null))
    setCurrent(nextRoundNumber % 2 === 0 ? 'X' : 'O')
  }

  const resetAll = () => {
    setRound(0)
    setCells(Array(9).fill(null))
    setCurrent('X')
    setScore({ X: 0, O: 0, draw: 0 })
  }

  let message = t(`Player ${current}'s turn`, `Giliran pemain ${current}`)
  if (winner)
    message = t(
      `Player ${winner.mark} wins! 🎉`,
      `Pemain ${winner.mark} menang! 🎉`
    )
  else if (isDraw) message = t("It's a draw!", 'Hasilnya seri!')

  return (
    <Box>
      <GameStats
        stats={[
          {
            label: 'X',
            value: score.X,
            highlight: !finished && current === 'X'
          },
          { label: t('Draw', 'Seri'), value: score.draw },
          {
            label: 'O',
            value: score.O,
            highlight: !finished && current === 'O'
          }
        ]}
      />

      <Text textAlign="center" fontWeight="semibold" mb={3} aria-live="polite">
        {message}
      </Text>

      <Grid
        templateColumns="repeat(3, 1fr)"
        gap={{ base: 2, sm: 3 }}
        w="100%"
        maxW="340px"
        mx="auto"
      >
        {cells.map((cell, i) => {
          const isWinning = winner?.line.includes(i)
          return (
            <chakra.button
              type="button"
              key={i}
              aria-label={`${t('Square', 'Kotak')} ${i + 1}: ${cell ?? t('empty', 'kosong')}`}
              onClick={() => play(i)}
              disabled={finished || Boolean(cell)}
              aspectRatio={1}
              borderRadius="2xl"
              borderWidth="2px"
              borderColor="border.ink"
              bg={isWinning ? 'brand.solid' : 'bg.card'}
              boxShadow="chip"
              fontFamily="heading"
              fontWeight="semibold"
              fontStyle="italic"
              fontSize={{ base: '4xl', sm: '5xl' }}
              lineHeight="1"
              color={
                isWinning
                  ? 'brand.contrast'
                  : cell
                    ? MARK_COLOR[cell]
                    : undefined
              }
              cursor={finished || cell ? 'default' : 'pointer'}
              transition="all 0.15s"
              _hover={
                !finished && !cell
                  ? {
                      bg: 'brand.subtle',
                      transform: 'translate(-1px, -1px)',
                      boxShadow: 'card'
                    }
                  : undefined
              }
              _focusVisible={{
                outline: '2px solid',
                outlineColor: 'brand.focusRing'
              }}
              opacity={finished && !isWinning && winner ? 0.5 : 1}
            >
              {cell}
            </chakra.button>
          )
        })}
      </Grid>

      <Box
        display="flex"
        justifyContent="center"
        gap={3}
        mt={5}
        flexWrap="wrap"
      >
        <Button onClick={nextRound} borderRadius="full">
          {finished
            ? t('Next round', 'Ronde berikutnya')
            : t('Restart round', 'Ulangi ronde')}{' '}
          <IoRefresh />
        </Button>
        <Button onClick={resetAll} variant="outline" borderRadius="full">
          {t('Reset score', 'Reset skor')}
        </Button>
      </Box>
    </Box>
  )
}
