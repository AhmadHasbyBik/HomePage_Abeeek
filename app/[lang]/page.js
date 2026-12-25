import NextLink from 'next/link'
import Image from 'next/image'
import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  HStack,
  Stack,
  Text
} from '@chakra-ui/react'
import {
  IoArrowForward,
  IoLocationSharp,
  IoLogoGithub,
  IoLogoLinkedin
} from 'react-icons/io5'
import { GiBroadsword, GiDragonHead, GiLaurelCrown } from 'react-icons/gi'
import Card from '../../components/card'
import Eyebrow from '../../components/eyebrow'
import Experience from '../../components/experience'
import LazyKnightScene from '../../components/knight-scene-lazy'
import Marquee from '../../components/marquee'
import Section from '../../components/section'
import SectionTitle from '../../components/section-title'
import Skills from '../../components/skills'
import { alternates, localePath } from '../../lib/i18n'
import { getLang, getT } from '../../lib/lang'
import { getProfile } from '../../lib/profile'
import avatar from '../../public/images/abik-avatar.jpg'

export const generateMetadata = async () => ({
  alternates: alternates('/', await getLang())
})

// Small ink-outlined label floating over the 3D scene
const SceneTag = ({ icon: TagIcon, children, ...props }) => (
  <HStack
    position="absolute"
    gap={1.5}
    px={3}
    py={1.5}
    bg="bg.card"
    borderWidth="2px"
    borderColor="border.ink"
    borderRadius="full"
    boxShadow="chip"
    fontSize={{ base: 'xs', md: 'sm' }}
    fontWeight="semibold"
    pointerEvents="none"
    {...props}
  >
    <TagIcon size={15} />
    <Text as="span">{children}</Text>
  </HStack>
)

export default async function Home() {
  const lang = await getLang()
  const t = await getT()
  const { bio, certifications, experiences, profile, skillGroups } =
    getProfile(lang)
  const allSkills = skillGroups.flatMap(g => g.skills)

  const stats = [
    {
      value: `${new Date().getFullYear() - profile.careerStart}+`,
      label: t('years in the field', 'tahun di lapangan')
    },
    { value: experiences.length, label: t('quests taken', 'misi dijalani') },
    { value: allSkills.length, label: t('tools mastered', 'tool dikuasai') }
  ]

  return (
    <>
      {/* ---------- Hero ---------- */}
      <Section mb="clamp(3.5rem, 8vw, 5rem)">
        <Grid
          templateColumns={{ base: '1fr', md: 'repeat(12, 1fr)' }}
          gap={{ base: 4, md: 5 }}
        >
          {/* The knight cat and the dragon */}
          <Card
            gridColumn={{ md: 'span 7' }}
            gridRow={{ md: 'span 2' }}
            p={0}
            minH={{ base: '380px', sm: '440px', md: '520px' }}
            overflow="hidden"
            bg="bg.hero"
          >
            <Box className="scene-sky" position="absolute" inset={0} />
            <Box className="scene-stars" />
            <LazyKnightScene padTop={24} padBottom={64} />
            <SceneTag
              icon={GiBroadsword}
              bottom={4}
              left="50%"
              transform="translateX(-50%)"
              whiteSpace="nowrap"
            >
              {t(
                'Tap to swing · drag to spin',
                'Ketuk untuk menebas · geser untuk memutar'
              )}
            </SceneTag>
          </Card>

          {/* Introduction */}
          <Card
            gridColumn={{ md: 'span 5' }}
            p={{ base: 6, md: 7 }}
            display="flex"
            flexDirection="column"
          >
            <Flex align="center" justify="space-between" gap={3} mb={6}>
              <Box
                boxSize={{ base: '68px', md: '76px' }}
                borderRadius="full"
                overflow="hidden"
                borderWidth="2px"
                borderColor="border.ink"
                boxShadow="chip"
                flexShrink={0}
              >
                <Image
                  src={avatar}
                  alt={t(`Photo of ${profile.name}`, `Foto ${profile.name}`)}
                  width={76}
                  height={76}
                  placeholder="blur"
                  priority
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
              <HStack
                gap={1.5}
                px={3}
                py={1.5}
                borderRadius="full"
                borderWidth="1.5px"
                borderColor="border.ink"
                bg="brand.subtle"
                fontSize="xs"
                fontWeight="semibold"
                whiteSpace="nowrap"
              >
                <IoLocationSharp />
                <Text as="span">{profile.location}</Text>
              </HStack>
            </Flex>
            <Heading
              as="h1"
              fontFamily="heading"
              fontWeight="semibold"
              fontSize={{ base: '4xl', md: '5xl' }}
              letterSpacing="-0.035em"
              lineHeight="1"
              css={{ fontVariationSettings: "'SOFT' 50, 'opsz' 144" }}
            >
              {profile.name}
            </Heading>
            <Text mt={4} fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.6">
              {profile.role}{' '}
              <Text as="span" fontFamily="heading" fontStyle="italic">
                {t('slaying bugs since', 'membasmi bug sejak')}{' '}
                {profile.careerStart}
              </Text>
              {t(
                '. Fullstack with Next.js, Express & Golang.',
                '. Fullstack dengan Next.js, Express & Golang.'
              )}
            </Text>
            <Flex gap={3} mt="auto" pt={6} flexWrap="wrap">
              <Button
                asChild
                borderRadius="full"
                flex={{ base: 1, sm: 'none' }}
              >
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IoLogoLinkedin /> LinkedIn
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                borderRadius="full"
                flex={{ base: 1, sm: 'none' }}
              >
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IoLogoGithub /> GitHub
                </a>
              </Button>
            </Flex>
          </Card>

          {/* Stats */}
          <Card gridColumn={{ md: 'span 5' }} p={0} bg="brand.subtle">
            <Grid templateColumns="repeat(3, 1fr)" h="full">
              {stats.map((stat, i) => (
                <Flex
                  key={stat.label}
                  direction="column"
                  justify="center"
                  align="center"
                  textAlign="center"
                  px={2}
                  py={{ base: 5, md: 6 }}
                  borderLeftWidth={i === 0 ? 0 : '2px'}
                  borderLeftStyle="dashed"
                  borderColor="border.ink"
                >
                  <Text
                    fontFamily="heading"
                    fontStyle="italic"
                    fontWeight="semibold"
                    fontSize={{ base: '4xl', md: '5xl' }}
                    lineHeight="1"
                    color="brand.fg"
                  >
                    {stat.value}
                  </Text>
                  <Text fontSize="xs" fontWeight="medium" mt={2} maxW="10ch">
                    {stat.label}
                  </Text>
                </Flex>
              ))}
            </Grid>
          </Card>

          {/* Prologue */}
          <Card gridColumn={{ md: 'span 12' }} p={{ base: 6, md: 8 }}>
            <Eyebrow mb={2}>{t('Prologue', 'Prolog')}</Eyebrow>
            <Text
              fontSize={{ base: 'md', md: 'lg' }}
              lineHeight="1.8"
              textWrap="pretty"
            >
              <Box
                as="span"
                float="left"
                fontFamily="heading"
                fontWeight="semibold"
                fontSize="4.2em"
                lineHeight="0.85"
                mr="0.1em"
                mt="0.06em"
                color="brand.fg"
                aria-hidden="true"
              >
                {profile.about[0]}
              </Box>
              <Box as="span" srOnly>
                {profile.about[0]}
              </Box>
              {profile.about.slice(1)}
            </Text>
          </Card>
        </Grid>

        <Box mt={{ base: 10, md: 12 }}>
          <Marquee items={allSkills} />
        </Box>
      </Section>

      {/* ---------- Experience ---------- */}
      <Section>
        <SectionTitle
          chapter="I"
          eyebrow={t('The chronicle', 'Catatan perjalanan')}
        >
          {t("Where I've worked", 'Pengalaman kerja')}
        </SectionTitle>
        <Experience items={experiences} />
      </Section>

      {/* ---------- Background ---------- */}
      <Section>
        <SectionTitle
          chapter="II"
          eyebrow={t('Schooling & honours', 'Pendidikan & penghargaan')}
        >
          {t('Background', 'Latar belakang')}
        </SectionTitle>
        <Grid
          templateColumns={{ base: '1fr', md: '7fr 5fr' }}
          gap={{ base: 5, md: 6 }}
          alignItems="start"
        >
          <Card p={{ base: 5, md: 7 }}>
            <Text
              fontFamily="heading"
              fontWeight="semibold"
              fontSize="2xl"
              mb={5}
            >
              {t('Milestones', 'Tonggak perjalanan')}
            </Text>
            <Stack as="ol" gap={0} listStyleType="none">
              {bio.map((item, i) => (
                <Grid
                  as="li"
                  key={`${item.year}-${item.text}`}
                  templateColumns="14px 1fr"
                  gap={4}
                >
                  <Flex direction="column" align="center">
                    <Box
                      boxSize="14px"
                      mt="5px"
                      borderRadius="full"
                      borderWidth="2px"
                      borderColor="border.ink"
                      bg={i === bio.length - 1 ? 'brand.solid' : 'bg.card'}
                      flexShrink={0}
                    />
                    {i < bio.length - 1 && (
                      <Box
                        flex="1"
                        borderLeftWidth="2px"
                        borderLeftStyle="dotted"
                        borderColor="border.ink"
                        opacity={0.5}
                        my={1}
                      />
                    )}
                  </Flex>
                  <Box pb={i < bio.length - 1 ? 5 : 0}>
                    <Text
                      fontFamily="heading"
                      fontStyle="italic"
                      fontWeight="semibold"
                      color="brand.fg"
                      lineHeight="1.4"
                    >
                      {item.year}
                    </Text>
                    <Text fontSize="sm" mt={0.5} lineHeight="1.65">
                      {item.text}
                    </Text>
                  </Box>
                </Grid>
              ))}
            </Stack>
          </Card>

          <Card p={{ base: 5, md: 7 }} bg="brand.subtle">
            <Text
              fontFamily="heading"
              fontWeight="semibold"
              fontSize="2xl"
              mb={5}
            >
              {t('Honours', 'Sertifikat')}
            </Text>
            <Stack as="ul" gap={4} listStyleType="none">
              {certifications.map(cert => (
                <HStack as="li" key={cert.name} align="flex-start" gap={3}>
                  <Box
                    display="grid"
                    placeItems="center"
                    boxSize={9}
                    borderRadius="full"
                    borderWidth="2px"
                    borderColor="border.ink"
                    bg="gold"
                    color="ink"
                    flexShrink={0}
                  >
                    <GiLaurelCrown size={18} />
                  </Box>
                  <Box minW={0}>
                    <Text
                      fontSize="sm"
                      fontWeight="semibold"
                      lineHeight="short"
                    >
                      {cert.name}
                    </Text>
                    <Text fontSize="xs" color="fg.soft" mt={1}>
                      {cert.issuer} · {cert.date}
                    </Text>
                  </Box>
                </HStack>
              ))}
            </Stack>
          </Card>
        </Grid>
      </Section>

      {/* ---------- Skills ---------- */}
      <Section>
        <SectionTitle
          chapter="III"
          eyebrow={t('The armoury', 'Gudang senjata')}
        >
          {t('Skills & tools', 'Keahlian & tool')}
        </SectionTitle>
        <Skills groups={skillGroups} />
      </Section>

      {/* ---------- Commissions ---------- */}
      <Section>
        <SectionTitle
          chapter="IV"
          eyebrow={t('Open for commissions', 'Menerima pesanan')}
        >
          {t('Websites for your business', 'Website untuk bisnis Anda')}
        </SectionTitle>
        <Card p={0} overflow="hidden" interactive>
          <Grid templateColumns={{ base: '1fr', md: '5fr 7fr' }}>
            <Flex
              direction="column"
              justify="center"
              p={{ base: 6, md: 8 }}
              order={{ base: 2, md: 1 }}
            >
              <Text
                fontFamily="heading"
                fontWeight="semibold"
                fontSize={{ base: '2xl', md: '3xl' }}
                lineHeight="1.1"
                letterSpacing="-0.02em"
              >
                {t(
                  'Landing pages & company sites, from',
                  'Landing page & situs perusahaan, mulai'
                )}{' '}
                <Text as="span" fontStyle="italic" color="brand.fg">
                  {t('$99', 'Rp699.000')}
                </Text>
              </Text>
              <Text mt={3} color="fg.soft" lineHeight="1.65">
                {t(
                  "Nine ready-made designs in three packages, tailored to your brand, fast on phones and happy on plain cPanel hosting. Hosting isn't included; we sort it out over chat.",
                  'Sembilan desain siap pakai dalam tiga paket, disesuaikan dengan brand Anda, cepat di HP, dan cukup hosting cPanel biasa. Hosting belum termasuk, kita bahas lewat chat.'
                )}
              </Text>
              <Flex gap={3} mt={6} flexWrap="wrap">
                <Button asChild borderRadius="full">
                  <NextLink href={localePath('/product', lang)} scroll={false}>
                    {t('See packages', 'Lihat paket')} <IoArrowForward />
                  </NextLink>
                </Button>
              </Flex>
            </Flex>
            <Box
              position="relative"
              order={{ base: 1, md: 2 }}
              borderLeftWidth={{ md: '2px' }}
              borderBottomWidth={{ base: '2px', md: 0 }}
              borderColor="border.ink"
              bg="ink"
              minH={{ base: '200px', md: '300px' }}
            >
              <Image
                src={`/images/product/${lang}/all/semua-tema.webp`}
                alt={t(
                  'Nine website designs available as packages',
                  'Sembilan desain website yang tersedia dalam paket'
                )}
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                style={{ objectFit: 'cover' }}
              />
            </Box>
          </Grid>
        </Card>
      </Section>

      {/* ---------- Side quests ---------- */}
      <Section mb="0">
        <Card
          bg="dragon"
          color="#fff7f4"
          p={{ base: 6, md: 10 }}
          overflow="hidden"
        >
          <Box
            position="absolute"
            right={{ base: '-30px', md: '-10px' }}
            bottom={{ base: '-30px', md: '-40px' }}
            opacity={0.14}
            pointerEvents="none"
            aria-hidden="true"
          >
            <GiDragonHead size={220} />
          </Box>
          <Flex
            position="relative"
            direction={{ base: 'column', md: 'row' }}
            align={{ base: 'flex-start', md: 'center' }}
            justify="space-between"
            gap={6}
          >
            <Box>
              <Text
                fontFamily="heading"
                fontStyle="italic"
                fontSize="lg"
                opacity={0.85}
              >
                {t('Side quests', 'Misi sampingan')}
              </Text>
              <Text
                fontFamily="heading"
                fontWeight="semibold"
                fontSize={{ base: '3xl', md: '4xl' }}
                lineHeight="1.05"
                letterSpacing="-0.02em"
              >
                {t('Need a break, traveller?', 'Butuh istirahat, pengembara?')}
              </Text>
              <Text mt={2} opacity={0.9} maxW="42ch">
                {t(
                  'Rest at the tavern and play a few small browser games I built.',
                  'Singgah di kedai dan mainkan beberapa game browser kecil buatan saya.'
                )}
              </Text>
            </Box>
            <Flex gap={3} flexWrap="wrap">
              <Button asChild borderRadius="full" size="lg">
                <NextLink href={localePath('/games', lang)} scroll={false}>
                  {t('Play games', 'Main game')} <IoArrowForward />
                </NextLink>
              </Button>
              <Button asChild variant="outline" borderRadius="full" size="lg">
                <NextLink href={localePath('/works', lang)} scroll={false}>
                  {t('See projects', 'Lihat proyek')}
                </NextLink>
              </Button>
            </Flex>
          </Flex>
        </Card>
      </Section>
    </>
  )
}
