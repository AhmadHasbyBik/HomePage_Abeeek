'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Box, Flex, Grid, Text } from '@chakra-ui/react'
import Card from '../card'

const Part = ({ children }) => (
  <Box
    px={{ base: 3, md: 5 }}
    py={{ base: 2.5, md: 3 }}
    borderRadius="14px"
    borderWidth="2px"
    borderColor="border.ink"
    bg="brand.subtle"
    fontWeight="semibold"
    fontSize={{ base: 'sm', md: 'md' }}
    textAlign="center"
  >
    {children}
  </Box>
)

// A message travelling between two parts of the system
const Wire = ({ both }) => (
  <Box position="relative" flex="1" minW="36px" h="24px" aria-hidden="true">
    <Box
      position="absolute"
      top="11px"
      insetX={0}
      borderTopWidth="2px"
      borderStyle="dashed"
      borderColor="border.ink"
    />
    {(both ? [1, -1] : [1]).map(dir => (
      <motion.span
        key={dir}
        initial={false}
        animate={{ left: dir > 0 ? ['0%', '100%'] : ['100%', '0%'] }}
        transition={{
          duration: 1.8,
          delay: dir > 0 ? 0 : 0.9,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        style={{
          position: 'absolute',
          top: 5,
          width: 14,
          height: 14,
          marginLeft: -7,
          borderRadius: 999,
          border: '2px solid var(--chakra-colors-border-ink)',
          background: dir > 0 ? 'var(--chakra-colors-brand-solid)' : '#d4a72c'
        }}
      />
    ))}
  </Box>
)

// How the system works, one step (or one connection) at a time
const Flow = ({ steps, ordered }) => {
  const [active, setActive] = useState(0)
  const step = steps[active]

  return (
    <Card p={{ base: 4, md: 7 }}>
      <Grid
        templateColumns={{
          base: `repeat(${steps.length}, 1fr)`
        }}
        position="relative"
      >
        {/* the thread through the steps, filled up to the chosen one */}
        {ordered && (
          <Box
            position="absolute"
            top="20px"
            left={`${50 / steps.length}%`}
            right={`${50 / steps.length}%`}
            h="4px"
            borderRadius="full"
            bg="brand.muted"
            aria-hidden="true"
          >
            <Box
              h="full"
              borderRadius="full"
              bg="brand.fg"
              transition="width 0.45s ease"
              style={{ width: `${(active / (steps.length - 1)) * 100}%` }}
            />
          </Box>
        )}
        {steps.map((s, i) => {
          const on = i === active
          const done = ordered && i < active
          return (
            <Flex
              as="button"
              type="button"
              key={s.title}
              aria-pressed={on}
              onClick={() => setActive(i)}
              direction="column"
              align="center"
              gap={2}
              minW={0}
              cursor="pointer"
              position="relative"
              css={{ '&:hover .dot': { transform: 'translateY(-2px)' } }}
            >
              <Box
                className="dot"
                display="grid"
                placeItems="center"
                minW="44px"
                h="44px"
                px={3}
                borderRadius="full"
                borderWidth="2px"
                borderColor="border.ink"
                bg={on || done ? 'brand.solid' : 'bg.card'}
                color={on || done ? 'brand.contrast' : 'fg.page'}
                boxShadow={on ? 'chip' : 'none'}
                fontFamily={ordered ? 'heading' : 'body'}
                fontWeight="semibold"
                fontSize={ordered ? 'lg' : { base: 'xs', md: 'sm' }}
                transition="background 0.3s, transform 0.2s"
              >
                {ordered ? i + 1 : s.title}
              </Box>
              {ordered && (
                <Text
                  as="span"
                  fontSize={{ base: '2xs', sm: 'xs', md: 'sm' }}
                  fontWeight={on ? 'bold' : 'medium'}
                  color={on ? 'fg.page' : 'fg.soft'}
                  lineHeight="1.2"
                  px={0.5}
                >
                  {s.title}
                </Text>
              )}
            </Flex>
          )
        })}
      </Grid>

      <Box
        mt={{ base: 5, md: 7 }}
        minH={{ base: ordered ? '150px' : '170px', sm: '110px' }}
        display="grid"
        alignItems="center"
        aria-live="polite"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22 }}
          >
            {step.between && (
              <Flex align="center" gap={2} maxW="560px" mx="auto" mb={5}>
                <Part>{step.between[0]}</Part>
                <Wire both={step.both} />
                <Part>{step.between[1]}</Part>
              </Flex>
            )}
            <Text
              textAlign="center"
              fontSize={{ base: 'md', md: 'lg' }}
              maxW="60ch"
              mx="auto"
            >
              {step.text}
            </Text>
          </motion.div>
        </AnimatePresence>
      </Box>
    </Card>
  )
}

export default Flow
