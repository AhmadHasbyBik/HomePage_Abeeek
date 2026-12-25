'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Box, Text, chakra } from '@chakra-ui/react'
import { GiBroadsword, GiDragonHead, GiStopwatch } from 'react-icons/gi'
import { useT } from '../lang'
import GameStats from './game-stats'
import useBest from './use-best'

type Phase = 'idle' | 'waiting' | 'draw' | 'result' | 'early'

const rate = (ms: number): [en: string, id: string] => {
  if (ms < 200) return ['Lightning blade! ⚡', 'Pedang kilat! ⚡']
  if (ms < 260)
    return ['Royal guard reflexes 🛡️', 'Refleks pengawal kerajaan 🛡️']
  if (ms < 350) return ['Not bad, squire.', 'Lumayan, calon kesatria.']
  return ['The dragon got a snack…', 'Naganya dapat camilan…']
}

export default function QuickDraw() {
  const t = useT()
  const [phase, setPhase] = useState<Phase>('idle')
  const [last, setLast] = useState<number | null>(null)
  const [history, setHistory] = useState<number[]>([])
  const [best, submitBest] = useBest('quick-draw-best', true)
  const [newBest, setNewBest] = useState(false)
  const shownAt = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const act = () => {
    if (phase === 'waiting') {
      clearTimeout(timer.current)
      setPhase('early')
      return
    }
    if (phase === 'draw') {
      const ms = Math.round(performance.now() - shownAt.current)
      setLast(ms)
      setHistory(h => [...h, ms].slice(-5))
      setNewBest(submitBest(ms))
      setPhase('result')
      return
    }
    // idle, result or early: start a new duel
    setNewBest(false)
    setPhase('waiting')
    timer.current = setTimeout(
      () => {
        shownAt.current = performance.now()
        setPhase('draw')
      },
      1200 + Math.random() * 2600
    )
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      if (!e.repeat) act()
    }
  }

  const average = history.length
    ? Math.round(history.reduce((a, b) => a + b, 0) / history.length)
    : null

  const look = {
    idle: { bg: 'bg.card', color: 'fg.page' },
    waiting: { bg: 'brand.subtle', color: 'fg.page' },
    draw: { bg: 'dragon', color: '#fff7f4' },
    result: { bg: 'bg.card', color: 'fg.page' },
    early: { bg: 'gold', color: 'ink' }
  }[phase]

  return (
    <Box>
      <GameStats
        stats={[
          { label: t('Last', 'Terakhir'), value: last ? `${last}ms` : '-' },
          {
            label: t('Avg (5)', 'Rata-rata (5)'),
            value: average ? `${average}ms` : '-'
          },
          { label: t('Best', 'Terbaik'), value: best ? `${best}ms` : '-' }
        ]}
      />

      <chakra.button
        type="button"
        onPointerDown={act}
        onKeyDown={onKey}
        aria-live="polite"
        w="full"
        minH={{ base: '300px', sm: '340px' }}
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        gap={3}
        px={6}
        borderRadius="2xl"
        borderWidth="2px"
        borderColor="border.ink"
        boxShadow="card"
        bg={look.bg}
        color={look.color}
        textAlign="center"
        cursor="pointer"
        userSelect="none"
        transition="background 0.1s"
        css={{
          touchAction: 'manipulation',
          WebkitTapHighlightColor: 'transparent'
        }}
        _focusVisible={{
          outline: '2px solid',
          outlineColor: 'brand.focusRing'
        }}
      >
        {phase === 'idle' && (
          <>
            <GiBroadsword size={56} />
            <Text fontFamily="heading" fontWeight="semibold" fontSize="3xl">
              Quick Draw
            </Text>
            <Text maxW="32ch">
              {t(
                "Tap to step into the duel. When the dragon appears, tap as fast as you can. Don't draw too early!",
                'Ketuk untuk mulai berduel. Begitu naga muncul, ketuk secepat mungkin. Jangan mencabut pedang terlalu cepat!'
              )}
            </Text>
          </>
        )}
        {phase === 'waiting' && (
          <>
            <GiStopwatch size={56} />
            <Text fontFamily="heading" fontWeight="semibold" fontSize="3xl">
              {t('Steady…', 'Tahan…')}
            </Text>
            <Text>{t('Wait for the dragon.', 'Tunggu naganya.')}</Text>
          </>
        )}
        {phase === 'draw' && (
          <>
            <GiDragonHead size={96} />
            <Text
              fontFamily="heading"
              fontWeight="bold"
              fontStyle="italic"
              fontSize="5xl"
              lineHeight="1"
            >
              {t('DRAW!', 'SERANG!')}
            </Text>
          </>
        )}
        {phase === 'result' && last !== null && (
          <>
            <Text
              fontFamily="heading"
              fontWeight="semibold"
              fontStyle="italic"
              fontSize="6xl"
              lineHeight="1"
              color="brand.fg"
            >
              {last}ms
            </Text>
            <Text fontWeight="semibold">
              {t(...rate(last))}
              {newBest ? t(' New best 🏆', ' Rekor baru 🏆') : ''}
            </Text>
            <Text fontSize="sm" opacity={0.75}>
              {t('Tap to duel again', 'Ketuk untuk berduel lagi')}
            </Text>
          </>
        )}
        {phase === 'early' && (
          <>
            <Text fontFamily="heading" fontWeight="semibold" fontSize="4xl">
              {t('Too soon!', 'Terlalu cepat!')}
            </Text>
            <Text>
              {t(
                'A knight waits for the dragon. Tap to try again.',
                'Kesatria menunggu naganya. Ketuk untuk mencoba lagi.'
              )}
            </Text>
          </>
        )}
      </chakra.button>
    </Box>
  )
}
