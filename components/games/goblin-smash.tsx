'use client'

import { useState, type KeyboardEvent } from 'react'
import Image from 'next/image'
import { Box, Button, Grid, Text, chakra } from '@chakra-ui/react'
import { GiGoblinHead, GiImpLaugh } from 'react-icons/gi'
import { IoPlay, IoRefresh } from 'react-icons/io5'
import { useT } from '../lang'
import GameStats from './game-stats'
import useBest from './use-best'
import useInterval from '../../lib/use-interval'
import kingCat from '../../public/knight-cat-icon.png'

type Kind = 'goblin' | 'gold' | 'king'
type Pop = { hole: number; kind: Kind; id: number }
type Status = 'idle' | 'running' | 'over'

const HOLES = 9
const ROUND_SECONDS = 30
const POINTS: Record<Kind, number> = { goblin: 1, gold: 3, king: -3 }
const LABEL: Record<Kind, [en: string, id: string]> = {
  goblin: ['a goblin', 'goblin'],
  gold: ['a golden imp', 'imp emas'],
  king: ['the king', 'sang raja']
}

function randomPop(prev: Pop | null): Pop {
  let hole = Math.floor(Math.random() * HOLES)
  if (prev && hole === prev.hole)
    hole = (hole + 1 + Math.floor(Math.random() * (HOLES - 1))) % HOLES
  const r = Math.random()
  const kind: Kind = r < 0.12 ? 'gold' : r < 0.28 ? 'king' : 'goblin'
  return { hole, kind, id: (prev?.id ?? 0) + 1 }
}

export default function GoblinSmash() {
  const t = useT()
  const [status, setStatus] = useState<Status>('idle')
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS)
  const [score, setScore] = useState(0)
  const [pop, setPop] = useState<Pop | null>(null)
  const [flash, setFlash] = useState<{
    hole: number
    points: number
    id: number
  } | null>(null)
  const [best, submitBest] = useBest('goblin-best')
  const [newBest, setNewBest] = useState(false)

  const running = status === 'running'
  // goblins pop faster as the round goes on
  const spawnDelay = Math.max(480, 950 - (ROUND_SECONDS - timeLeft) * 16)

  useInterval(
    () => {
      const next = timeLeft - 1
      setTimeLeft(next)
      if (next <= 0) {
        setStatus('over')
        setPop(null)
        setNewBest(submitBest(score))
      }
    },
    running ? 1000 : null
  )

  useInterval(
    () => {
      setPop(randomPop(pop))
      setFlash(null)
    },
    running ? spawnDelay : null
  )

  const start = () => {
    setScore(0)
    setTimeLeft(ROUND_SECONDS)
    setPop(null)
    setFlash(null)
    setNewBest(false)
    setStatus('running')
  }

  const whack = (hole: number) => {
    if (!running || !pop || pop.hole !== hole) return
    const points = POINTS[pop.kind]
    setScore(s => Math.max(0, s + points))
    setFlash({ hole, points, id: pop.id })
    setPop(null)
  }

  const onKey = (e: KeyboardEvent, hole: number) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      whack(hole)
    }
  }

  let message = t(
    'Bonk the goblins, spare the king!',
    'Pukul goblinnya, jangan kenai sang raja!'
  )
  if (running)
    message = t(
      'Golden imps are worth 3 · bonking the king costs 3',
      'Imp emas bernilai 3 · memukul raja mengurangi 3'
    )
  if (status === 'over')
    message =
      t(`Time's up! You scored ${score}`, `Waktu habis! Skor Anda ${score}`) +
      (newBest ? t(' · new best 🏆', ' · rekor baru 🏆') : '')

  return (
    <Box>
      <GameStats
        stats={[
          { label: t('Score', 'Skor'), value: score },
          {
            label: t('Time', 'Waktu'),
            value: `${timeLeft}s`,
            highlight: running && timeLeft <= 5
          },
          { label: t('Best', 'Terbaik'), value: best ?? '-' }
        ]}
      />

      <Text textAlign="center" fontWeight="semibold" mb={3} aria-live="polite">
        {message}
      </Text>

      <Grid
        templateColumns="repeat(3, 1fr)"
        gap={{ base: 2.5, sm: 3 }}
        maxW="360px"
        mx="auto"
        css={{ touchAction: 'manipulation' }}
      >
        {Array.from({ length: HOLES }, (_, i) => {
          const here = pop?.hole === i ? pop : null
          return (
            <chakra.button
              key={i}
              type="button"
              aria-label={`${t('Hole', 'Lubang')} ${i + 1}${here ? `, ${t(...LABEL[here.kind])}` : ''}`}
              onPointerDown={() => whack(i)}
              onKeyDown={e => onKey(e, i)}
              position="relative"
              aspectRatio={1}
              overflow="hidden"
              borderRadius="2xl"
              borderWidth="2px"
              borderColor="border.ink"
              bg="brand.subtle"
              boxShadow="chip"
              cursor={running ? 'pointer' : 'default'}
              userSelect="none"
              css={{ WebkitTapHighlightColor: 'transparent' }}
              _active={
                running ? { transform: 'translate(1px, 1px)' } : undefined
              }
              _focusVisible={{
                outline: '2px solid',
                outlineColor: 'brand.focusRing'
              }}
            >
              {/* the burrow */}
              <Box
                position="absolute"
                bottom="9%"
                left="12%"
                right="12%"
                h="24%"
                borderRadius="full"
                bg="ink"
                opacity={0.85}
              />
              {/* who pops out */}
              <Box
                position="absolute"
                insetX={0}
                bottom="16%"
                h="70%"
                display="flex"
                alignItems="flex-end"
                justifyContent="center"
                transform={here ? 'translateY(0)' : 'translateY(130%)'}
                transition="transform 0.12s ease-out"
                pointerEvents="none"
              >
                {here?.kind === 'goblin' && (
                  <Box color="emerald">
                    <GiGoblinHead size={58} />
                  </Box>
                )}
                {here?.kind === 'gold' && (
                  <Box color="gold">
                    <GiImpLaugh size={58} />
                  </Box>
                )}
                {here?.kind === 'king' && (
                  <Box
                    boxSize="58px"
                    borderRadius="full"
                    overflow="hidden"
                    borderWidth="2px"
                    borderColor="border.ink"
                  >
                    <Image src={kingCat} alt="" width={58} height={58} />
                  </Box>
                )}
              </Box>
              {flash?.hole === i && (
                <Box
                  key={flash.id}
                  className="pop-score"
                  position="absolute"
                  top="8%"
                  left="50%"
                  fontFamily="heading"
                  fontWeight="bold"
                  fontSize="xl"
                  color={flash.points > 0 ? 'emerald' : 'dragon'}
                  pointerEvents="none"
                >
                  {flash.points > 0 ? `+${flash.points}` : flash.points}
                </Box>
              )}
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
              {running ? t('Restart', 'Ulangi') : t('Play again', 'Main lagi')}{' '}
              <IoRefresh />
            </>
          )}
        </Button>
      </Box>
    </Box>
  )
}
