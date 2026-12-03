import NextLink from 'next/link'
import Image from 'next/image'
import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Text
} from '@chakra-ui/react'
import {
  IoArrowForward,
  IoGameController,
  IoLocationSharp,
  IoLogoGithub,
  IoLogoLinkedin,
  IoRibbon
} from 'react-icons/io5'
import Card from '../components/card'
import Eyebrow from '../components/eyebrow'
import Experience from '../components/experience'
import Marquee from '../components/marquee'
import Paragraph from '../components/paragraph'
import Section from '../components/section'
import SectionTitle from '../components/section-title'
import Skills from '../components/skills'
import LazyVoxelCat from '../components/voxel-cat-lazy'
import {
  bio,
  certifications,
  experiences,
  profile,
  skillGroups
} from '../lib/profile'
import avatar from '../public/images/abik-avatar.jpg'

const allSkills = skillGroups.flatMap(g => g.skills)
const half = Math.ceil(allSkills.length / 2)

const stats = [
  {
    value: `${new Date().getFullYear() - profile.careerStart}+`,
    label: 'years building'
  },
  { value: experiences.length, label: 'roles' },
  { value: allSkills.length, label: 'tools' }
]

export default function Home() {
  return (
    <>
      {/* ---------- Bento hero ---------- */}
      <Section mb="4rem">
        <Grid templateColumns={{ base: '1fr', md: 'repeat(6, 1fr)' }} gap={4}>
          {/* 3D disco cat */}
          <Card
            gridColumn={{ md: 'span 4' }}
            gridRow={{ md: 'span 2' }}
            p={0}
            minH={{ base: '340px', sm: '400px', md: '460px' }}
            overflow="hidden"
            bg="bg.card"
          >
            <Box className="cat-stage" position="absolute" inset={0} />
            <LazyVoxelCat />
            <Box position="absolute" top={5} left={6} pointerEvents="none">
              <Eyebrow>abeeek.exe · disco mode</Eyebrow>
            </Box>
            <Box
              position="absolute"
              bottom={5}
              left={6}
              right={6}
              pointerEvents="none"
            >
              <Text
                fontFamily="heading"
                fontWeight="bold"
                fontSize={{ base: '2xl', md: '3xl' }}
                letterSpacing="-0.03em"
              >
                {profile.greeting}
              </Text>
              <Text fontSize="sm" color="fg.soft">
                Drag to spin the cat.
              </Text>
            </Box>
          </Card>

          {/* Profile */}
          <Card gridColumn={{ md: 'span 2' }}>
            <Flex direction="column" h="full" gap={4}>
              <Box
                boxSize="76px"
                borderRadius="full"
                overflow="hidden"
                borderWidth="3px"
                borderColor="brand.solid"
                boxShadow="0 10px 30px -10px rgba(224,106,125,0.7)"
                flexShrink={0}
              >
                <Image
                  src={avatar}
                  alt={`Photo of ${profile.name}`}
                  width={76}
                  height={76}
                  placeholder="blur"
                  priority
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
              <Box>
                <Heading
                  as="h1"
                  fontFamily="heading"
                  fontWeight="bold"
                  fontSize="2xl"
                  letterSpacing="-0.03em"
                  lineHeight="1.1"
                >
                  {profile.name}
                </Heading>
                <Text mt={1}>{profile.role}</Text>
                <Text fontSize="sm" color="fg.soft">
                  {profile.tagline}
                </Text>
              </Box>
              <HStack gap={1.5} fontSize="sm" color="fg.soft" mt="auto">
                <IoLocationSharp />
                <Text>{profile.location}</Text>
              </HStack>
            </Flex>
          </Card>

          {/* Stats */}
          <Card gridColumn={{ md: 'span 2' }}>
            <SimpleGrid columns={3} gap={2} h="full" alignItems="center">
              {stats.map(stat => (
                <Box key={stat.label} textAlign="center">
                  <Text
                    className="disco-text"
                    fontFamily="heading"
                    fontWeight="bold"
                    fontSize={{ base: '3xl', md: '3xl' }}
                    lineHeight="1"
                  >
                    {stat.value}
                  </Text>
                  <Text fontSize="xs" color="fg.soft" mt={1}>
                    {stat.label}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>
          </Card>

          {/* About */}
          <Card gridColumn={{ md: 'span 4' }}>
            <Eyebrow mb={3}>About me</Eyebrow>
            <Paragraph>{profile.about}</Paragraph>
          </Card>

          {/* Connect */}
          <Card gridColumn={{ md: 'span 2' }}>
            <Flex direction="column" h="full" gap={3}>
              <Eyebrow>Let&apos;s connect</Eyebrow>
              <Text
                fontFamily="heading"
                fontWeight="bold"
                fontSize="xl"
                lineHeight="short"
              >
                Have an idea? Let&apos;s build it together.
              </Text>
              <Stack gap={2} mt="auto">
                <Button asChild borderRadius="full" w="full">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IoLogoLinkedin /> LinkedIn
                  </a>
                </Button>
                <Button asChild variant="outline" borderRadius="full" w="full">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IoLogoGithub /> GitHub
                  </a>
                </Button>
              </Stack>
            </Flex>
          </Card>

          {/* Skill strip */}
          <Card gridColumn={{ md: 'span 6' }} px={0} py={4}>
            <Stack gap={2}>
              <Marquee items={allSkills.slice(0, half)} speed={55} />
              <Marquee items={allSkills.slice(half)} speed={60} reverse />
            </Stack>
          </Card>
        </Grid>
      </Section>

      {/* ---------- Experience ---------- */}
      <Section>
        <SectionTitle index="01" eyebrow="Experience">
          Where I&apos;ve worked
        </SectionTitle>
        <Experience items={experiences} />
      </Section>

      {/* ---------- Background ---------- */}
      <Section>
        <SectionTitle index="02" eyebrow="Background">
          Education &amp; certifications
        </SectionTitle>
        <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
          <Card>
            <Eyebrow mb={4}>Bio</Eyebrow>
            <Stack gap={4}>
              {bio.map(item => (
                <Grid
                  key={`${item.year}-${item.text}`}
                  templateColumns="104px 1fr"
                  gap={3}
                >
                  <Text
                    fontFamily="mono"
                    fontSize="xs"
                    color="brand.fg"
                    pt="3px"
                  >
                    {item.year}
                  </Text>
                  <Text fontSize="sm">{item.text}</Text>
                </Grid>
              ))}
            </Stack>
          </Card>
          <Card>
            <Eyebrow mb={4}>Certifications</Eyebrow>
            <Stack gap={4}>
              {certifications.map(cert => (
                <HStack key={cert.name} align="flex-start" gap={3}>
                  <Box
                    display="grid"
                    placeItems="center"
                    boxSize={8}
                    borderRadius="xl"
                    bg="brand.subtle"
                    color="brand.fg"
                    flexShrink={0}
                  >
                    <IoRibbon />
                  </Box>
                  <Box>
                    <Text
                      fontSize="sm"
                      fontWeight="semibold"
                      lineHeight="short"
                    >
                      {cert.name}
                    </Text>
                    <Text fontSize="xs" color="fg.soft" mt={0.5}>
                      {cert.issuer} · {cert.date}
                    </Text>
                  </Box>
                </HStack>
              ))}
            </Stack>
          </Card>
        </Grid>
      </Section>

      {/* ---------- Toolbox ---------- */}
      <Section>
        <SectionTitle index="03" eyebrow="Toolbox">
          Skills &amp; tools
        </SectionTitle>
        <Skills groups={skillGroups} />
      </Section>

      {/* ---------- Games CTA ---------- */}
      <Section mb="0">
        <Card className="disco-border" p={{ base: 6, md: 8 }}>
          <Flex
            direction={{ base: 'column', md: 'row' }}
            align={{ base: 'flex-start', md: 'center' }}
            justify="space-between"
            gap={5}
          >
            <HStack gap={4} align="center">
              <Box
                display="grid"
                placeItems="center"
                boxSize={14}
                borderRadius="2xl"
                bg="brand.solid"
                color="brand.contrast"
                flexShrink={0}
              >
                <IoGameController size={28} />
              </Box>
              <Box>
                <Text fontFamily="heading" fontWeight="bold" fontSize="xl">
                  Need a break?
                </Text>
                <Text fontSize="sm" color="fg.soft">
                  Play a few quick browser games I built.
                </Text>
              </Box>
            </HStack>
            <HStack gap={2} flexWrap="wrap">
              <Button asChild borderRadius="full">
                <NextLink href="/games" scroll={false}>
                  Play games <IoArrowForward />
                </NextLink>
              </Button>
              <Button asChild variant="ghost" borderRadius="full">
                <NextLink href="/works" scroll={false}>
                  See projects
                </NextLink>
              </Button>
            </HStack>
          </Flex>
        </Card>
      </Section>
    </>
  )
}
