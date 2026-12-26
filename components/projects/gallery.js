'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { Box, Button, Flex, Text } from '@chakra-ui/react'
import { IoExpand } from 'react-icons/io5'
import { useT } from '../lang'
import { PhoneFrame } from '../product/frames'
import Lightbox from '../product/lightbox'
import FilterTabs from './filter-tabs'

const ALL = 'all'
const FIRST = 6

const Caption = ({ children }) => (
  <Text fontSize="sm" color="fg.soft" mt={2.5} px={1} textAlign="left">
    {children}
  </Text>
)

const Gallery = ({ groups, title }) => {
  const t = useT()
  const [group, setGroup] = useState(ALL)
  const [expanded, setExpanded] = useState(false)
  const [open, setOpen] = useState(null)
  const onClose = useCallback(() => setOpen(null), [])

  const everything = groups.flatMap(g => g.pictures)
  const pictures =
    group === ALL ? everything : groups.find(g => g.title === group).pictures
  const wide = pictures.filter(p => !p.phone)
  const phones = pictures.filter(p => p.phone)
  const collapsed = group === ALL && !expanded && wide.length > FIRST

  const zoomLabel = picture =>
    t(`Enlarge: ${picture.caption}`, `Perbesar: ${picture.caption}`)

  return (
    <>
      <FilterTabs
        label={t('Filter screenshots', 'Saring screenshot')}
        mb={{ base: 5, md: 7 }}
        value={group}
        onChange={setGroup}
        options={[
          { value: ALL, label: t('All', 'Semua'), count: everything.length },
          ...groups.map(g => ({
            value: g.title,
            label: g.title,
            count: g.pictures.length
          }))
        ]}
      />

      <motion.div
        key={group}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        {/* columns keep every picture at its own proportions */}
        <Box
          css={{ columnGap: '24px' }}
          columnCount={{ base: 1, sm: wide.length > 1 ? 2 : 1 }}
        >
          {(collapsed ? wide.slice(0, FIRST) : wide).map(picture => (
            <Box
              as="button"
              type="button"
              key={picture.src}
              aria-label={zoomLabel(picture)}
              onClick={() => setOpen(pictures.indexOf(picture))}
              display="block"
              w="full"
              mb={6}
              cursor="zoom-in"
              css={{
                breakInside: 'avoid',
                '& .zoom': { opacity: 0, transition: 'opacity 0.2s' },
                '&:hover .zoom, &:focus-visible .zoom': { opacity: 1 }
              }}
            >
              <Box
                position="relative"
                borderWidth="2px"
                borderColor="border.ink"
                borderRadius="14px"
                overflow="hidden"
                boxShadow="chip"
                bg="brand.subtle"
              >
                <Image
                  src={picture.src}
                  alt=""
                  width={picture.width}
                  height={picture.height}
                  sizes="(max-width: 480px) 92vw, 480px"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                <Box
                  className="zoom"
                  position="absolute"
                  right={2.5}
                  bottom={2.5}
                  display="grid"
                  placeItems="center"
                  boxSize={9}
                  borderRadius="full"
                  borderWidth="2px"
                  borderColor="border.ink"
                  bg="brand.solid"
                  color="brand.contrast"
                  aria-hidden="true"
                >
                  <IoExpand />
                </Box>
              </Box>
              <Caption>{picture.caption}</Caption>
            </Box>
          ))}
        </Box>

        {collapsed && (
          <Flex justify="center" mt={2} mb={phones.length ? 10 : 0}>
            <Button
              variant="outline"
              borderRadius="full"
              onClick={() => setExpanded(true)}
            >
              {t(
                `Show ${wide.length - FIRST} more`,
                `Tampilkan ${wide.length - FIRST} lagi`
              )}
            </Button>
          </Flex>
        )}

        {phones.length > 0 && (
          <Flex justify="center" gap={{ base: 5, sm: 10 }} pt={2}>
            {phones.map(picture => (
              <Box
                as="button"
                type="button"
                key={picture.src}
                aria-label={zoomLabel(picture)}
                onClick={() => setOpen(pictures.indexOf(picture))}
                w="full"
                maxW="210px"
                minW={0}
                cursor="zoom-in"
                transition="transform 0.3s ease"
                _hover={{ transform: 'translateY(-6px) rotate(-1deg)' }}
              >
                <PhoneFrame
                  image={picture}
                  alt=""
                  statusBar={{ bg: picture.top, dark: false }}
                  sizes="210px"
                />
                <Caption>{picture.caption}</Caption>
              </Box>
            ))}
          </Flex>
        )}
      </motion.div>

      <AnimatePresence>
        {open !== null && (
          <Lightbox
            title={title}
            slides={pictures}
            startIndex={open}
            onClose={onClose}
          />
        )}
      </AnimatePresence>
    </>
  )
}

export default Gallery
