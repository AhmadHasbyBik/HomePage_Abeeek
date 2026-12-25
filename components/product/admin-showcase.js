'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { Box, Flex, Grid, Stack, Text } from '@chakra-ui/react'
import { IoCheckmark } from 'react-icons/io5'
import { useT } from '../lang'
import { BrowserFrame } from './frames'
import { TierBadge } from './bits'

// Pro vs Enterprise admin panel, switchable
const AdminShowcase = ({ panels }) => {
  const t = useT()
  const [active, setActive] = useState(0)
  const [shot, setShot] = useState(0)
  const panel = panels[active]
  const image = panel.shots[shot] ?? panel.shots[0]

  return (
    <Grid
      templateColumns={{ base: '1fr', md: '5fr 7fr' }}
      gap={{ base: 5, md: 8 }}
      alignItems="center"
    >
      <Box>
        <Flex
          gap={2}
          mb={5}
          role="tablist"
          aria-label={t('Choose a package', 'Pilih paket')}
        >
          {panels.map((p, i) => (
            <Box
              as="button"
              type="button"
              role="tab"
              key={p.tier}
              aria-selected={i === active}
              onClick={() => {
                setActive(i)
                setShot(0)
              }}
              px={4}
              py={2}
              borderRadius="full"
              borderWidth="2px"
              borderColor="border.ink"
              fontSize="sm"
              fontWeight="semibold"
              bg={i === active ? 'brand.solid' : 'bg.card'}
              color={i === active ? 'brand.contrast' : 'fg.page'}
              boxShadow={i === active ? 'chip' : 'none'}
              transition="all 0.2s"
              cursor="pointer"
              _hover={{ bg: i === active ? 'brand.solid' : 'brand.subtle' }}
            >
              Admin {p.tier}
            </Box>
          ))}
        </Flex>

        <AnimatePresence mode="wait">
          <motion.div
            key={panel.tier}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <TierBadge tier={panel.tier} mb={3} />
            <Text
              fontFamily="heading"
              fontWeight="semibold"
              fontSize={{ base: '2xl', md: '3xl' }}
              lineHeight="1.1"
              letterSpacing="-0.02em"
            >
              {panel.title}
            </Text>
            <Text color="fg.soft" mt={2} mb={4}>
              {panel.text}
            </Text>
            <Stack as="ul" gap={2} listStyleType="none">
              {panel.features.map(f => (
                <Flex
                  as="li"
                  key={f}
                  gap={2.5}
                  align="flex-start"
                  fontSize="sm"
                >
                  <Box
                    display="grid"
                    placeItems="center"
                    boxSize={5}
                    mt="1px"
                    borderRadius="full"
                    bg="brand.solid"
                    color="brand.contrast"
                    borderWidth="1.5px"
                    borderColor="border.ink"
                    flexShrink={0}
                  >
                    <IoCheckmark size={12} />
                  </Box>
                  {f}
                </Flex>
              ))}
            </Stack>
          </motion.div>
        </AnimatePresence>
      </Box>

      <Box>
        <BrowserFrame
          url={t('yourbusiness.com/admin', 'namabisnisanda.com/admin')}
        >
          <Box position="relative" aspectRatio={16 / 10} bg="bg.card">
            <AnimatePresence initial={false}>
              <motion.div
                key={image.src}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                style={{ position: 'absolute', inset: 0 }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 95vw, 600px"
                  style={{ objectFit: 'cover', objectPosition: 'top' }}
                />
              </motion.div>
            </AnimatePresence>
          </Box>
        </BrowserFrame>
        {panel.shots.length > 1 && (
          <Flex gap={2} mt={4} justify="center" flexWrap="wrap">
            {panel.shots.map((s, i) => (
              <Box
                as="button"
                type="button"
                key={s.src}
                onClick={() => setShot(i)}
                aria-pressed={i === shot}
                px={3}
                py={1}
                borderRadius="full"
                borderWidth="1.5px"
                borderColor={i === shot ? 'border.ink' : 'border.card'}
                bg={i === shot ? 'brand.subtle' : 'transparent'}
                fontSize="xs"
                fontWeight="semibold"
                cursor="pointer"
              >
                {s.label}
              </Box>
            ))}
          </Flex>
        )}
      </Box>
    </Grid>
  )
}

export default AdminShowcase
