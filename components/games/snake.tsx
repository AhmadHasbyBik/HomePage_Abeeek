'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { Box, Button, IconButton, Text } from '@chakra-ui/react'
import {
  IoArrowBack,
  IoArrowDown,
  IoArrowForward,
  IoArrowUp,
  IoPause,
  IoPlay
} from 'react-icons/io5'
import useInterval from '../../lib/use-interval'
import { useT } from '../lang'
import GameStats from './game-stats'

type Point = { x: number; y: number }
type Dir = { dx: number; dy: number }
type Status = 'idle' | 'countdown' | 'running' | 'paused' | 'over'
type Game = { snake: Point[]; dir: Dir; apple: Point; score: number }

// Board
const CELL = 20
const COLS = 25
const ROWS = 19
const WIDTH = COLS * CELL
const HEIGHT = ROWS * CELL

// Speed: ms per step, getting faster as the score grows
const stepDelay = (score: number) => Math.max(65, 115 - score * 3)

const HIGHSCORE_KEY = 'highscore'

const DIRS = {
  up: { dx: 0, dy: -1 },
  down: { dx: 0, dy: 1 },
  left: { dx: -1, dy: 0 },
  right: { dx: 1, dy: 0 }
} satisfies Record<string, Dir>
type DirName = keyof typeof DIRS

const KEY_DIR: Record<string, DirName> = {
  arrowup: 'up',
  arrowdown: 'down',
  arrowleft: 'left',
  arrowright: 'right',
  w: 'up',
  s: 'down',
  a: 'left',
  d: 'right'
}

const same = (a: Point, b: Point) => a.x === b.x && a.y === b.y

function randomFreeCell(snake: Point[]): Point {
  const free: Point[] = []
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (!snake.some(p => p.x === x && p.y === y)) free.push({ x, y })
    }
  }
  return free[Math.floor(Math.random() * free.length)] ?? { x: -1, y: -1 }
}

const START_SNAKE: Point[] = [
  { x: 12, y: 12 },
  { x: 12, y: 13 },
  { x: 12, y: 14 }
]

const idleGame = (): Game => ({
  snake: START_SNAKE,
  dir: DIRS.up,
  apple: { x: 12, y: 5 },
  score: 0
})

function draw(canvas: HTMLCanvasElement, game: Game) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Render at device resolution so it stays sharp on retina screens
  const dpr = window.devicePixelRatio || 1
  if (canvas.width !== WIDTH * dpr) {
    canvas.width = WIDTH * dpr
    canvas.height = HEIGHT * dpr
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, WIDTH, HEIGHT)

  // Checkerboard
  ctx.fillStyle = 'rgba(224, 99, 134, 0.08)'
  for (let y = 0; y < ROWS; y++) {
    for (let x = y % 2; x < COLS; x += 2) {
      ctx.fillRect(x * CELL, y * CELL, CELL, CELL)
    }
  }

  const cell = (p: Point, inset: number, radius: number) => {
    const x = p.x * CELL + inset
    const y = p.y * CELL + inset
    const size = CELL - inset * 2
    ctx.beginPath()
    if (ctx.roundRect) ctx.roundRect(x, y, size, size, radius)
    else ctx.rect(x, y, size, size)
    ctx.fill()
  }

  // Apple
  const { apple } = game
  if (apple.x >= 0) {
    const ax = apple.x * CELL + CELL / 2
    const ay = apple.y * CELL + CELL / 2
    ctx.fillStyle = '#d23b4a'
    ctx.beginPath()
    ctx.arc(ax, ay + 1, CELL / 2 - 3, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#2f9e7a'
    ctx.beginPath()
    ctx.ellipse(ax + 3, ay - 6, 4, 2, -0.6, 0, Math.PI * 2)
    ctx.fill()
  }

  // Body (alternating pinks), then the head on top
  game.snake.slice(1).forEach((p, i) => {
    ctx.fillStyle = i % 2 === 0 ? '#ee86a0' : '#f5a8bc'
    cell(p, 1.5, 5)
  })

  const head = game.snake[0]
  ctx.fillStyle = '#e06386'
  cell(head, 0.5, 6)

  // Eyes looking in the moving direction
  const { dx, dy } = game.dir
  const cx = head.x * CELL + CELL / 2
  const cy = head.y * CELL + CELL / 2
  for (const side of [-1, 1]) {
    const x = cx + dx * 3 + (dy !== 0 ? 4 * side : 0)
    const y = cy + dy * 3 + (dx !== 0 ? 4 * side : 0)
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(x, y, 2.6, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#1f1720'
    ctx.beginPath()
    ctx.arc(x + dx, y + dy, 1.3, 0, Math.PI * 2)
    ctx.fill()
  }
}

export default function SnakeGame() {
  const t = useT()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [game, setGame] = useState<Game>(idleGame)
  const gameRef = useRef<Game>(game)
  const queue = useRef<Dir[]>([])
  const swipeStart = useRef<{ x: number; y: number } | null>(null)

  const [status, setStatus] = useState<Status>('idle')
  const [count, setCount] = useState(3)
  const [highscore, setHighscore] = useState(0)
  const [newHighscore, setNewHighscore] = useState(false)

  const commit = (next: Game) => {
    gameRef.current = next
    setGame(next)
  }

  const start = () => {
    queue.current = []
    commit({
      snake: START_SNAKE,
      dir: DIRS.up,
      apple: randomFreeCell(START_SNAKE),
      score: 0
    })
    setNewHighscore(false)
    setCount(3)
    setStatus('countdown')
  }

  const togglePause = useCallback(() => {
    setStatus(s =>
      s === 'running' ? 'paused' : s === 'paused' ? 'running' : s
    )
  }, [])

  const endGame = (score: number) => {
    setStatus('over')
    if (score > highscore) {
      setHighscore(score)
      setNewHighscore(true)
      localStorage.setItem(HIGHSCORE_KEY, String(score))
    }
  }

  const step = () => {
    const g = gameRef.current
    const dir = queue.current.shift() ?? g.dir
    const head = { x: g.snake[0].x + dir.dx, y: g.snake[0].y + dir.dy }
    const ate = same(head, g.apple)
    // The tail moves out of the way this step unless the snake grows
    const body = ate ? g.snake : g.snake.slice(0, -1)

    const hitWall = head.x < 0 || head.y < 0 || head.x >= COLS || head.y >= ROWS
    if (hitWall || body.some(p => same(p, head))) {
      endGame(g.score)
      return
    }

    const snake = [head, ...body]
    commit({
      snake,
      dir,
      apple: ate ? randomFreeCell(snake) : g.apple,
      score: ate ? g.score + 1 : g.score
    })
  }

  // Queue a turn; ignores reversing into itself and repeated directions
  const turn = useCallback((name: DirName) => {
    const next = DIRS[name]
    const last = queue.current[queue.current.length - 1] ?? gameRef.current.dir
    const reverse = last.dx + next.dx === 0 && last.dy + next.dy === 0
    const repeat = last.dx === next.dx && last.dy === next.dy
    if (reverse || repeat || queue.current.length >= 3) return
    queue.current.push(next)
  }, [])

  useInterval(step, status === 'running' ? stepDelay(game.score) : null)

  useInterval(
    () => {
      if (count <= 1) setStatus('running')
      else setCount(c => c - 1)
    },
    status === 'countdown' ? 700 : null
  )

  // Redraw after every change
  useEffect(() => {
    if (canvasRef.current) draw(canvasRef.current, game)
  }, [game])

  // Stored highscore
  useEffect(() => {
    const stored = parseInt(localStorage.getItem(HIGHSCORE_KEY) ?? '0', 10)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored > 0) setHighscore(stored)
  }, [])

  // Pause when the tab is hidden
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) setStatus(s => (s === 'running' ? 'paused' : s))
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // Keyboard
  const startRef = useRef(start)
  useEffect(() => {
    startRef.current = start
  })
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('input, textarea, [contenteditable="true"]')) return

      const key = e.key.toLowerCase()
      const playing =
        status === 'running' || status === 'countdown' || status === 'paused'
      const dir = KEY_DIR[key]

      if (dir) {
        // Stop the arrow keys from scrolling the page while playing
        if (playing) e.preventDefault()
        if (status === 'running' || status === 'countdown') turn(dir)
        return
      }
      if (key === ' ' || key === 'enter' || key === 'p') {
        // Let Space/Enter activate a focused button normally
        if (key !== 'p' && target?.closest('button')) return
        e.preventDefault()
        if (status === 'idle' || status === 'over') startRef.current()
        else togglePause()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [status, turn, togglePause])

  // Swipe on the board
  const onPointerDown = (e: ReactPointerEvent) => {
    swipeStart.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e: ReactPointerEvent) => {
    const s = swipeStart.current
    swipeStart.current = null
    if (!s || (status !== 'running' && status !== 'countdown')) return
    const dx = e.clientX - s.x
    const dy = e.clientY - s.y
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return
    if (Math.abs(dx) > Math.abs(dy)) turn(dx > 0 ? 'right' : 'left')
    else turn(dy > 0 ? 'down' : 'up')
  }

  const pad = (name: DirName, label: string, icon: ReactNode) => (
    <IconButton
      aria-label={label}
      size="lg"
      variant="subtle"
      borderRadius="xl"
      onPointerDown={e => {
        e.preventDefault()
        turn(name)
      }}
    >
      {icon}
    </IconButton>
  )

  return (
    <Box>
      <GameStats
        stats={[
          { label: t('Score', 'Skor'), value: game.score },
          {
            label: t('Best', 'Terbaik'),
            value: Math.max(highscore, game.score),
            highlight: newHighscore
          }
        ]}
      />

      <Box
        position="relative"
        borderRadius="2xl"
        overflow="hidden"
        borderWidth="2px"
        borderColor="border.ink"
        bg="bg.card"
        boxShadow="card"
        css={{ touchAction: 'none' }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          aria-label={t('Snake game board', 'Papan game ular')}
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            aspectRatio: `${WIDTH} / ${HEIGHT}`
          }}
        />

        {status !== 'running' && (
          <Box
            position="absolute"
            inset={0}
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            gap={3}
            bg={status === 'countdown' ? 'transparent' : 'blackAlpha.300'}
            textAlign="center"
            p={4}
          >
            {status === 'countdown' && (
              <Text
                fontSize="6xl"
                fontFamily="heading"
                fontWeight="bold"
                color="brand.500"
                textShadow="0 2px 12px rgba(0,0,0,0.2)"
              >
                {count}
              </Text>
            )}

            {(status === 'over' || status === 'paused') && (
              <Box
                bg="bg.card"
                borderRadius="xl"
                borderWidth="2px"
                borderColor="border.ink"
                px={5}
                py={3}
                boxShadow="card"
              >
                <Text fontFamily="heading" fontWeight="bold" fontSize="xl">
                  {status === 'over'
                    ? t('Game over', 'Permainan selesai')
                    : t('Paused', 'Dijeda')}
                </Text>
                {status === 'over' && (
                  <Text fontSize="sm" color="fg.soft">
                    {newHighscore
                      ? t(
                          `New best: ${game.score} 🎉`,
                          `Rekor baru: ${game.score} 🎉`
                        )
                      : `${t('Score', 'Skor')}: ${game.score}`}
                  </Text>
                )}
              </Box>
            )}

            {(status === 'idle' || status === 'over') && (
              <Button onClick={start} borderRadius="full" size="lg">
                <IoPlay />{' '}
                {status === 'over'
                  ? t('Play again', 'Main lagi')
                  : t('Start game', 'Mulai main')}
              </Button>
            )}
            {status === 'paused' && (
              <Button onClick={togglePause} borderRadius="full" size="lg">
                <IoPlay /> {t('Resume', 'Lanjutkan')}
              </Button>
            )}
          </Box>
        )}
      </Box>

      <Box display="flex" justifyContent="center" mt={3} minH="40px">
        {status === 'running' && (
          <Button
            onClick={togglePause}
            variant="ghost"
            size="sm"
            borderRadius="full"
          >
            <IoPause /> {t('Pause', 'Jeda')}
          </Button>
        )}
      </Box>

      {/* On-screen pad: shown on small screens and touch devices */}
      <div className="snake-dpad">
        <span />
        {pad('up', t('Up', 'Atas'), <IoArrowUp />)}
        <span />
        {pad('left', t('Left', 'Kiri'), <IoArrowBack />)}
        {pad('down', t('Down', 'Bawah'), <IoArrowDown />)}
        {pad('right', t('Right', 'Kanan'), <IoArrowForward />)}
      </div>

      <Text
        className="snake-hint"
        fontSize="sm"
        color="fg.soft"
        textAlign="center"
      >
        {t(
          'Arrow keys / W A S D to move · Space to start or pause',
          'Tombol panah / W A S D untuk bergerak · Spasi untuk mulai atau jeda'
        )}
      </Text>
      <Text
        className="snake-hint-touch"
        fontSize="sm"
        color="fg.soft"
        textAlign="center"
        mt={3}
      >
        {t(
          'Swipe on the board or use the pad',
          'Geser di papan atau pakai pad'
        )}
      </Text>
    </Box>
  )
}
