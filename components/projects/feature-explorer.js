'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { Box, Grid, Text } from '@chakra-ui/react'
import { BrowserFrame } from '../product/frames'

const Shot = ({ image, sizes }) => (
  <Image
    src={image.src}
    alt={image.caption}
    fill
    sizes={sizes}
    style={{ objectFit: 'cover', objectPosition: 'top' }}
  />
)

// Pick a feature on the left, see its screen on the right. On small screens
// the picture opens right under the chosen feature.
const FeatureExplorer = ({ features, title }) => {
  const [active, setActive] = useState(0)
  const { image } = features[active]

  return (
    <Grid
      templateColumns={{ base: '1fr', md: '5fr 8fr' }}
      gap={{ base: 0, md: 7 }}
      alignItems="start"
    >
      <Box as="ul" listStyleType="none" display="grid" gap={2}>
        {features.map((feature, i) => {
          const on = i === active
          return (
            <Box as="li" key={feature.title} minW={0}>
              <Box
                as="button"
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                w="full"
                textAlign="left"
                px={4}
                py={3}
                borderRadius="16px"
                borderWidth="2px"
                borderColor={on ? 'border.ink' : 'transparent'}
                bg={on ? 'bg.card' : 'transparent'}
                boxShadow={on ? 'chip' : 'none'}
                cursor="pointer"
                transition="background 0.2s, border-color 0.2s"
                _hover={{ bg: on ? 'bg.card' : 'brand.subtle' }}
              >
                <Text
                  fontFamily="heading"
                  fontWeight="semibold"
                  fontSize="lg"
                  letterSpacing="-0.02em"
                  color={on ? 'brand.fg' : 'fg.page'}
                >
                  {feature.title}
                </Text>
                <Text fontSize="sm" color="fg.soft" mt={0.5}>
                  {feature.text}
                </Text>
              </Box>
              {on && (
                <Box display={{ base: 'block', md: 'none' }} pt={3} pb={4}>
                  <BrowserFrame url={title}>
                    <Box position="relative" aspectRatio={16 / 10}>
                      <Shot image={feature.image} sizes="92vw" />
                    </Box>
                  </BrowserFrame>
                </Box>
              )}
            </Box>
          )
        })}
      </Box>

      <Box
        display={{ base: 'none', md: 'block' }}
        position="sticky"
        top="96px"
        minW={0}
      >
        <BrowserFrame url={title}>
          <Box
            position="relative"
            aspectRatio={16 / 10}
            overflow="hidden"
            bg="bg.card"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={image.src}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ position: 'absolute', inset: 0 }}
              >
                <Shot image={image} sizes="620px" />
              </motion.div>
            </AnimatePresence>
          </Box>
        </BrowserFrame>
        <Text fontSize="sm" color="fg.soft" mt={4} textAlign="center">
          {image.caption}
        </Text>
      </Box>
    </Grid>
  )
}

export default FeatureExplorer
