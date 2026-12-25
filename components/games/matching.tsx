'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Box, Button, Text } from '@chakra-ui/react'
import { IoRefresh } from 'react-icons/io5'
import { useT } from '../lang'
import GameStats from './game-stats'

const OBJECTS = ['🤖', '👽', '👻', '🤡', '🐧', '🦚', '😄', '🚀']
const FLIP_BACK_DELAY = 800
const BEST_KEY = 'matching-best'

const shuffle = () =>
  [...OBJECTS, ...OBJECTS]
    .map(value => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value)

export default function Matching() {
  const t = useT()
  const [cards, setCards] = useState<string[]>([])
  const [open, setOpen] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [best, setBest] = useState<number | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const finished = cards.length > 0 && matched.length === cards.length
  const locked = open.length === 2

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }

  const newGame = useCallback(() => {
    clearTimer()
    setCards(shuffle())
    setOpen([])
    setMatched([])
    setMoves(0)
  }, [])

  // Shuffle and read the best score on the client only, so the server HTML
  // matches the first client render.
  useEffect(() => {
    const stored = Number(localStorage.getItem(BEST_KEY))
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored > 0) setBest(stored)
    newGame()
    return clearTimer
  }, [newGame])

  const flip = (i: number) => {
    if (!cards.length || locked || finished) return
    if (open.includes(i) || matched.includes(i)) return

    if (open.length === 0) {
      setOpen([i])
      return
    }

    const first = open[0]
    const nextMoves = moves + 1
    setOpen([first, i])
    setMoves(nextMoves)

    if (cards[first] === cards[i]) {
      const nextMatched = [...matched, first, i]
      setMatched(nextMatched)
      setOpen([])
      if (
        nextMatched.length === cards.length &&
        (best === null || nextMoves < best)
      ) {
        setBest(nextMoves)
        localStorage.setItem(BEST_KEY, String(nextMoves))
      }
    } else {
      timer.current = setTimeout(() => setOpen([]), FLIP_BACK_DELAY)
    }
  }

  return (
    <Box>
      <GameStats
        stats={[
          { label: t('Moves', 'Langkah'), value: moves },
          {
            label: t('Pairs', 'Pasangan'),
            value: `${matched.length / 2}/${OBJECTS.length}`
          },
          {
            label: t('Best', 'Terbaik'),
            value: best ?? '-',
            highlight: finished
          }
        ]}
      />

      <Text textAlign="center" fontWeight="semibold" mb={3} aria-live="polite">
        {finished
          ? t(
              `Well done! You found every pair in ${moves} moves 🎉`,
              `Hebat! Semua pasangan ditemukan dalam ${moves} langkah 🎉`
            )
          : t('Find all the matching pairs', 'Temukan semua pasangan gambar')}
      </Text>

      <div className="memory-board">
        {(cards.length
          ? cards
          : Array<string>(OBJECTS.length * 2).fill('')
        ).map((value, i) => {
          const isOpen = open.includes(i) || matched.includes(i)
          return (
            <button
              type="button"
              key={i}
              aria-label={
                isOpen
                  ? value
                  : t(`Hidden card ${i + 1}`, `Kartu tertutup ${i + 1}`)
              }
              onClick={() => flip(i)}
              className={`memory-card${isOpen ? ' is-open' : ''}${
                matched.includes(i) ? ' is-matched' : ''
              }`}
            >
              <span className="memory-card-inner">
                <span className="memory-card-back" aria-hidden="true" />
                <span className="memory-card-front">{value}</span>
              </span>
            </button>
          )
        })}
      </div>

      <Box display="flex" justifyContent="center" mt={5}>
        <Button onClick={newGame} borderRadius="full">
          {t('New game', 'Game baru')} <IoRefresh />
        </Button>
      </Box>
    </Box>
  )
}
