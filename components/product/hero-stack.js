'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Box } from '@chakra-ui/react'
import { useT } from '../lang'

const MotionBox = motion.create(Box)

// Three ad pictures dealt like cards, fanning out a little more on hover,
// with a spinning price seal on top
const POSES = [
  {
    rest: { x: '-34%', y: 18, rotate: -11 },
    hover: { x: '-46%', y: 8, rotate: -15 }
  },
  {
    rest: { x: '34%', y: 18, rotate: 11 },
    hover: { x: '46%', y: 8, rotate: 15 }
  },
  {
    rest: { x: '0%', y: -6, rotate: 0 },
    hover: { x: '0%', y: -16, rotate: -2 }
  }
]

const HeroStack = ({ cards }) => {
  const t = useT()
  return (
    <MotionBox
      position="relative"
      w="full"
      h="full"
      minH={{ base: '320px', sm: '380px', md: '440px' }}
      initial="hidden"
      animate="rest"
      whileHover="hover"
    >
      {cards.slice(0, 3).map((card, i) => (
        <MotionBox
          key={card.src}
          position="absolute"
          top="50%"
          left="50%"
          w={{ base: '52%', md: '58%' }}
          mt={{ base: '-26%', md: '-29%' }}
          ml={{ base: '-26%', md: '-29%' }}
          aspectRatio={1}
          borderRadius="14px"
          overflow="hidden"
          borderWidth="2px"
          borderColor="border.ink"
          boxShadow="card"
          bg="ink"
          zIndex={i === 2 ? 2 : 1}
          variants={{
            hidden: { x: '0%', y: 60, rotate: 0, opacity: 0 },
            rest: {
              ...POSES[i].rest,
              opacity: 1,
              transition: {
                delay: 0.15 + i * 0.12,
                type: 'spring',
                stiffness: 120,
                damping: 16
              }
            },
            hover: {
              ...POSES[i].hover,
              transition: { type: 'spring', stiffness: 200, damping: 18 }
            }
          }}
        >
          <Box className={`hero-bob hero-bob-${i}`} w="full" h="full">
            <Image
              src={card.src}
              alt={card.alt}
              width={card.width}
              height={card.height}
              sizes="(max-width: 768px) 55vw, 280px"
              preload={i === 2}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>
        </MotionBox>
      ))}

      {/* price seal */}
      <MotionBox
        position="absolute"
        right={{ base: '2%', md: '0%' }}
        top={{ base: '2%', md: '4%' }}
        boxSize={{ base: '96px', md: '116px' }}
        zIndex={3}
        variants={{
          hidden: { scale: 0, rotate: -40 },
          rest: {
            scale: 1,
            rotate: 0,
            transition: {
              delay: 0.7,
              type: 'spring',
              stiffness: 160,
              damping: 12
            }
          },
          hover: { scale: 1.06 }
        }}
      >
        <Box
          position="absolute"
          inset={0}
          borderRadius="full"
          bg="gold"
          color="ink"
          borderWidth="2px"
          borderColor="ink"
          boxShadow="chip"
        />
        <Box
          as="svg"
          viewBox="0 0 120 120"
          position="absolute"
          inset={0}
          className="seal-spin"
        >
          <defs>
            <path
              id="seal-circle"
              d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"
            />
          </defs>
          <text
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="2.6"
            fill="#1f1720"
            style={{ fontFamily: 'var(--font-mono), monospace' }}
          >
            <textPath href="#seal-circle" textLength="274">
              {t(
                'FROM · 9 DESIGNS · 3 PACKAGES ·',
                'HARGA MULAI · 9 DESAIN · 3 PAKET ·'
              )}
            </textPath>
          </text>
        </Box>
        <Box
          position="absolute"
          inset={0}
          display="grid"
          placeItems="center"
          textAlign="center"
          color="ink"
          lineHeight="1"
        >
          <Box>
            <Box fontSize={{ base: '2xs', md: 'xs' }} fontWeight="bold">
              {t('USD', 'Rp')}
            </Box>
            <Box
              fontFamily="heading"
              fontStyle="italic"
              fontWeight="bold"
              fontSize={{ base: 'xl', md: '2xl' }}
              letterSpacing="-0.03em"
            >
              {t('$99', '699rb')}
            </Box>
          </Box>
        </Box>
      </MotionBox>
    </MotionBox>
  )
}

export default HeroStack
