'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import NextLink from 'next/link'
import Image from 'next/image'
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform
} from 'motion/react'
import {
  Box,
  Flex,
  Grid,
  Heading,
  LinkBox,
  LinkOverlay,
  Text
} from '@chakra-ui/react'
import { IoArrowForward } from 'react-icons/io5'
import { localePath } from '../../lib/i18n'
import Eyebrow from '../eyebrow'
import { useLang, useT } from '../lang'
import { BrowserFrame, PhoneFrame } from '../product/frames'
import FilterTabs from './filter-tabs'

const ALL = 'all'
const SLIDE_MS = 2400
const SPRING = { stiffness: 160, damping: 18 }

const TOUCH = '(hover: none)'
const onTouchChange = callback => {
  const query = window.matchMedia(TOUCH)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}
const useTouch = () =>
  useSyncExternalStore(
    onTouchChange,
    () => window.matchMedia(TOUCH).matches,
    () => false
  )

// Browser window that leans towards the pointer and flips through a few
// screenshots: while hovered, or while on screen on touch devices
const Stage = ({ project, priority, hovered, px, py }) => {
  const t = useT()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.6 })
  const touch = useTouch()
  const [index, setIndex] = useState(0)
  // the other screenshots are only loaded once they are about to be shown
  const [loaded, setLoaded] = useState(false)

  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), SPRING)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), SPRING)
  const phoneX = useSpring(useTransform(px, [-0.5, 0.5], [12, -12]), SPRING)
  const phoneY = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), SPRING)

  const playing = hovered || (touch && inView)
  const count = project.preview.length

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      setLoaded(true)
      setIndex(i => (i + 1) % count)
    }, SLIDE_MS)
    return () => clearInterval(timer)
  }, [playing, count])

  return (
    <Box
      ref={ref}
      position="relative"
      overflow="hidden"
      minH={{ base: '260px', sm: '360px', md: '400px' }}
      display="grid"
      gridTemplateColumns="minmax(0, 1fr)"
      alignItems="center"
      px={{ base: 5, md: 8 }}
      py={{ base: 8, md: 10 }}
      bg={{ base: project.tint.light, _dark: project.tint.dark }}
    >
      {/* dotted paper */}
      <Box
        position="absolute"
        inset={0}
        opacity={{ base: 0.14, _dark: 0.2 }}
        aria-hidden="true"
        css={{
          backgroundImage:
            'radial-gradient(currentColor 1.4px, transparent 1.5px)',
          backgroundSize: '18px 18px'
        }}
      />
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1000,
          width: '100%',
          position: 'relative'
        }}
      >
        <BrowserFrame
          url={project.url ? new URL(project.url).host : project.title}
        >
          <Box position="relative" aspectRatio={16 / 10} bg="bg.card">
            {project.preview.map(
              (image, i) =>
                (i === 0 || loaded || playing) && (
                  <Image
                    key={image.src}
                    src={image.src}
                    alt={i === 0 ? image.caption : ''}
                    fill
                    priority={priority && i === 0}
                    sizes="(max-width: 768px) 90vw, 560px"
                    style={{
                      objectFit: 'cover',
                      objectPosition: 'top',
                      opacity: i === index ? 1 : 0,
                      transition: 'opacity 0.6s ease'
                    }}
                  />
                )
            )}
          </Box>
        </BrowserFrame>
      </motion.div>

      {project.phone && (
        <motion.div
          style={{
            x: phoneX,
            y: phoneY,
            position: 'absolute',
            right: '5%',
            bottom: '-9%',
            width: '21%',
            maxWidth: 130
          }}
        >
          <PhoneFrame
            image={project.phone}
            alt=""
            statusBar={{ bg: project.phone.top, dark: false }}
            sizes="130px"
          />
        </motion.div>
      )}

      {/* above the card's link, so a picture can be chosen without opening it */}
      <Flex
        position="absolute"
        left={{ base: 4, md: 6 }}
        bottom={{ base: 1, md: 2 }}
        zIndex={1}
      >
        {project.preview.map((image, i) => (
          <Box
            as="button"
            type="button"
            key={image.src}
            aria-label={t(
              `${project.title}: show picture ${i + 1}`,
              `${project.title}: tampilkan gambar ${i + 1}`
            )}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => {
              setLoaded(true)
              setIndex(i)
            }}
            p={1.5}
            cursor="pointer"
          >
            <Box
              h="10px"
              w={i === index ? '26px' : '10px'}
              borderRadius="full"
              borderWidth="2px"
              borderColor="border.ink"
              bg={i === index ? 'brand.solid' : 'bg.card'}
              transition="width 0.3s ease, background 0.3s ease"
            />
          </Box>
        ))}
      </Flex>
    </Box>
  )
}

const ProjectCard = ({ project, flip, priority }) => {
  const lang = useLang()
  const t = useT()
  // The card's link lies on top of the picture, so the card itself follows
  // the pointer
  const [hovered, setHovered] = useState(false)
  const px = useMotionValue(0)
  const py = useMotionValue(0)

  return (
    <LinkBox
      as="article"
      onPointerEnter={e => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => {
        setHovered(false)
        px.set(0)
        py.set(0)
      }}
      onPointerMove={e => {
        if (e.pointerType !== 'mouse') return
        const box = e.currentTarget.getBoundingClientRect()
        px.set((e.clientX - box.left) / box.width - 0.5)
        py.set((e.clientY - box.top) / box.height - 0.5)
      }}
      bg="bg.card"
      borderWidth="2px"
      borderColor="border.ink"
      borderRadius="24px"
      overflow="hidden"
      boxShadow="card"
      transition="transform 0.2s ease, box-shadow 0.2s ease"
      css={{
        '& .go': { transition: 'transform 0.25s ease' },
        '&:hover .go': { transform: 'translateX(5px)' }
      }}
      _hover={{ transform: 'translate(-3px, -3px)', boxShadow: 'cardHover' }}
    >
      <Grid templateColumns={{ base: '1fr', md: flip ? '5fr 7fr' : '7fr 5fr' }}>
        <Box
          order={{ md: flip ? 2 : 1 }}
          minW={0}
          borderColor="border.ink"
          borderBottomWidth={{ base: '2px', md: 0 }}
          borderLeftWidth={{ md: flip ? '2px' : 0 }}
          borderRightWidth={{ md: flip ? 0 : '2px' }}
          display="grid"
        >
          <Stage
            project={project}
            priority={priority}
            hovered={hovered}
            px={px}
            py={py}
          />
        </Box>
        <Flex
          order={{ md: flip ? 1 : 2 }}
          direction="column"
          justify="center"
          minW={0}
          p={{ base: 5, sm: 6, md: 8 }}
        >
          <Eyebrow>{project.category}</Eyebrow>
          <LinkOverlay asChild>
            <NextLink
              href={localePath(`/works/${project.slug}`, lang)}
              aria-label={project.title}
            >
              <Heading
                as="h2"
                fontFamily="heading"
                fontWeight="semibold"
                fontSize={{ base: '3xl', md: '4xl' }}
                letterSpacing="-0.03em"
                lineHeight="1.05"
                mt={1}
              >
                {project.title}
              </Heading>
            </NextLink>
          </LinkOverlay>
          <Text fontSize="sm" fontWeight="semibold" mt={3}>
            {project.company}
            <Text as="span" color="fg.soft" fontWeight="medium">
              {' '}
              · {project.period}
            </Text>
          </Text>
          <Text color="fg.soft" mt={3}>
            {project.tagline}
          </Text>
          <Flex wrap="wrap" gap={1.5} mt={5}>
            {project.highlights.map(name => (
              <Box
                as="span"
                key={name}
                px={2.5}
                py={0.5}
                borderRadius="full"
                bg="brand.subtle"
                fontSize="xs"
                fontWeight="semibold"
              >
                {name}
              </Box>
            ))}
          </Flex>
          <Flex
            align="center"
            gap={2.5}
            mt={6}
            fontWeight="semibold"
            aria-hidden="true"
          >
            <Box
              className="go"
              display="grid"
              placeItems="center"
              boxSize={10}
              borderRadius="full"
              borderWidth="2px"
              borderColor="border.ink"
              bg="brand.solid"
              color="brand.contrast"
            >
              <IoArrowForward />
            </Box>
            {t('Open project', 'Buka proyek')}
          </Flex>
        </Flex>
      </Grid>
    </LinkBox>
  )
}

const ProjectList = ({ projects }) => {
  const t = useT()
  const [company, setCompany] = useState(ALL)
  const companies = [...new Set(projects.map(p => p.company))]
  const shown =
    company === ALL ? projects : projects.filter(p => p.company === company)

  return (
    <>
      <FilterTabs
        label={t('Filter projects by company', 'Saring proyek per perusahaan')}
        mb={{ base: 6, md: 8 }}
        value={company}
        onChange={setCompany}
        options={[
          { value: ALL, label: t('All', 'Semua'), count: projects.length },
          ...companies.map(name => ({
            value: name,
            label: name,
            count: projects.filter(p => p.company === name).length
          }))
        ]}
      />
      <Flex direction="column" gap={{ base: 6, md: 8 }}>
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project, i) => (
            <motion.div
              key={project.slug}
              layout="position"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard
                project={project}
                flip={i % 2 === 1}
                priority={i === 0}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </Flex>
    </>
  )
}

export default ProjectList
