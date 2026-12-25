'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { Box, Button, Flex, Grid, HStack, Text } from '@chakra-ui/react'
import { IoImages, IoLogoWhatsapp } from 'react-icons/io5'
import Lightbox from './lightbox'
import { TierBadge, Emph } from './bits'
import { useT } from '../lang'
import { waLink } from '../../lib/whatsapp'

const ALL = 'all'
const FILTERS = [ALL, 'Basic', 'Pro', 'Enterprise']

const orderMessage = (theme, t) =>
  t(
    `Hi Abeeek, I am interested in the ${theme.niche} design (${theme.tier} package). Can it be tailored to my business?`,
    `Halo Abeeek, saya tertarik dengan desain ${theme.niche} (paket ${theme.tier}). Bisa disesuaikan untuk bisnis saya?`
  )

const ThemeCard = ({ theme, onOpen }) => {
  const t = useT()
  return (
    <Box
      h="full"
      display="flex"
      flexDirection="column"
      bg="bg.card"
      borderWidth="2px"
      borderColor="border.ink"
      borderRadius="20px"
      overflow="hidden"
      boxShadow="card"
      transition="transform 0.2s ease, box-shadow 0.2s ease"
      _hover={{ transform: 'translate(-3px, -3px)', boxShadow: 'cardHover' }}
      css={{
        '& .cover img': {
          transition: 'transform 0.6s cubic-bezier(.22,1,.36,1)'
        },
        '&:hover .cover img': { transform: 'scale(1.06)' },
        '& .peek': {
          opacity: 0,
          transform: 'translateY(8px)',
          transition: 'all 0.25s ease'
        },
        '&:hover .peek, & .cover:focus-visible .peek': {
          opacity: 1,
          transform: 'none'
        }
      }}
    >
      <Box
        as="button"
        type="button"
        className="cover"
        onClick={() => onOpen(theme, 0)}
        aria-label={t(
          `Open the ${theme.niche} design gallery`,
          `Buka galeri desain ${theme.niche}`
        )}
        position="relative"
        aspectRatio={1}
        overflow="hidden"
        borderBottomWidth="2px"
        borderColor="border.ink"
        cursor="zoom-in"
        style={{ background: theme.dark }}
        _focusVisible={{
          outline: '3px solid',
          outlineColor: 'brand.focusRing',
          outlineOffset: '-3px'
        }}
      >
        <Image
          src={theme.cover.src}
          alt={t(
            `Ad for the ${theme.niche} website design`,
            `Iklan desain website ${theme.niche}`
          )}
          width={theme.cover.width}
          height={theme.cover.height}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 320px"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <Flex
          className="peek"
          position="absolute"
          insetX={3}
          bottom={3}
          justify="center"
        >
          <HStack
            gap={1.5}
            px={3}
            py={1.5}
            borderRadius="full"
            bg="bg.card"
            color="fg.page"
            borderWidth="2px"
            borderColor="border.ink"
            boxShadow="chip"
            fontSize="xs"
            fontWeight="semibold"
          >
            <IoImages />{' '}
            {t(
              `View ${theme.slides.length} pictures`,
              `Lihat ${theme.slides.length} gambar`
            )}
          </HStack>
        </Flex>
      </Box>

      <Flex direction="column" flex="1" p={5} gap={3}>
        <Flex align="center" justify="space-between" gap={2}>
          <TierBadge tier={theme.tier} />
          <Text fontSize="xs" color="fg.soft" truncate>
            Demo: {theme.brand}
          </Text>
        </Flex>
        <Text
          fontFamily="heading"
          fontWeight="semibold"
          fontSize="2xl"
          letterSpacing="-0.02em"
          lineHeight="1.1"
        >
          {theme.niche}
        </Text>
        <Text fontSize="sm" color="fg.soft" lineHeight="1.6">
          <Emph text={theme.headline} />
        </Text>
        <Flex gap={1.5} flexWrap="wrap">
          {theme.features.map(f => (
            <Text
              key={f}
              as="span"
              px={2.5}
              py={1}
              fontSize="2xs"
              fontWeight="semibold"
              borderRadius="full"
              borderWidth="1.5px"
              borderColor="border.card"
              bg="brand.subtle"
            >
              {f}
            </Text>
          ))}
        </Flex>
        <Flex gap={2} mt="auto" pt={2}>
          <Button
            size="sm"
            borderRadius="full"
            variant="outline"
            flex="1"
            onClick={() => onOpen(theme, 0)}
          >
            <IoImages /> {t('Gallery', 'Galeri')}
          </Button>
          <Button asChild size="sm" borderRadius="full" flex="1">
            <a
              href={waLink(orderMessage(theme, t))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IoLogoWhatsapp /> {t('Order', 'Pesan')}
            </a>
          </Button>
        </Flex>
      </Flex>
    </Box>
  )
}

const ThemeGallery = ({ themes }) => {
  const t = useT()
  const [filter, setFilter] = useState(ALL)
  const [open, setOpen] = useState(null)

  const shown = filter === ALL ? themes : themes.filter(x => x.tier === filter)
  const onOpen = useCallback((theme, index) => setOpen({ theme, index }), [])
  const onClose = useCallback(() => setOpen(null), [])

  return (
    <>
      <LayoutGroup>
        <Flex
          role="group"
          aria-label={t(
            'Filter designs by package',
            'Saring desain menurut paket'
          )}
          gap={1}
          p={1}
          mb={{ base: 6, md: 8 }}
          w="fit-content"
          maxW="full"
          overflowX="auto"
          bg="bg.card"
          borderWidth="2px"
          borderColor="border.ink"
          borderRadius="full"
          boxShadow="chip"
        >
          {FILTERS.map(f => {
            const active = f === filter
            const n =
              f === ALL
                ? themes.length
                : themes.filter(x => x.tier === f).length
            return (
              <Box
                as="button"
                type="button"
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={active}
                position="relative"
                px={{ base: 3, md: 4 }}
                py={1.5}
                borderRadius="full"
                fontSize="sm"
                fontWeight="semibold"
                whiteSpace="nowrap"
                color={active ? 'brand.contrast' : 'fg.page'}
                cursor="pointer"
                _focusVisible={{
                  outline: '2px solid',
                  outlineColor: 'brand.focusRing'
                }}
              >
                {active && (
                  <motion.span
                    layoutId="filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 999,
                      background: 'var(--chakra-colors-brand-solid)',
                      border: '2px solid var(--chakra-colors-border-ink)'
                    }}
                  />
                )}
                <Box as="span" position="relative">
                  {f === ALL ? t('All', 'Semua') : f}{' '}
                  <Box as="span" opacity={0.6} fontSize="xs">
                    {n}
                  </Box>
                </Box>
              </Box>
            )
          })}
        </Flex>

        <Grid
          templateColumns={{
            base: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(3, 1fr)'
          }}
          gap={{ base: 5, md: 6 }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map(theme => (
              <motion.div
                key={theme.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ minWidth: 0 }}
              >
                <ThemeCard theme={theme} onOpen={onOpen} />
              </motion.div>
            ))}
          </AnimatePresence>
        </Grid>
      </LayoutGroup>

      <AnimatePresence>
        {open && (
          <Lightbox
            key={open.theme.id}
            title={t(
              `${open.theme.niche} · ${open.theme.tier} package`,
              `${open.theme.niche} · Paket ${open.theme.tier}`
            )}
            slides={open.theme.slides}
            startIndex={open.index}
            onClose={onClose}
            cta={{
              href: waLink(orderMessage(open.theme, t)),
              label: t('Get this design', 'Pesan desain ini')
            }}
          />
        )}
      </AnimatePresence>
    </>
  )
}

export default ThemeGallery
