import NextLink from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  Link,
  SimpleGrid,
  Text
} from '@chakra-ui/react'
import {
  IoArrowBack,
  IoArrowForward,
  IoInformationCircleOutline,
  IoOpenOutline
} from 'react-icons/io5'
import { GiCheckedShield } from 'react-icons/gi'
import Card from '../../../../components/card'
import Eyebrow from '../../../../components/eyebrow'
import { BrowserFrame } from '../../../../components/product/frames'
import FeatureExplorer from '../../../../components/projects/feature-explorer'
import Flow from '../../../../components/projects/flow'
import Gallery from '../../../../components/projects/gallery'
import Section from '../../../../components/section'
import SectionTitle from '../../../../components/section-title'
import { alternates, localePath } from '../../../../lib/i18n'
import { getLang, getT } from '../../../../lib/lang'
import { PROJECT_SLUGS, getProject } from '../../../../lib/projects'

export const generateStaticParams = () => PROJECT_SLUGS.map(slug => ({ slug }))

export async function generateMetadata({ params }) {
  const { slug } = await params
  const lang = await getLang()
  const t = await getT()
  const project = getProject(slug, lang)
  if (!project) return { title: '404' }

  const { title, tagline: description } = project
  // JPG because WhatsApp does not preview WebP
  const images = [
    { url: project.share, width: 1200, height: 630, type: 'image/jpeg' }
  ]
  return {
    title,
    description,
    alternates: alternates(`/works/${slug}`, lang),
    openGraph: {
      type: 'website',
      locale: t('en_US', 'id_ID'),
      url: localePath(`/works/${slug}`, lang),
      siteName: 'Abeeek',
      title,
      description,
      images
    },
    twitter: { card: 'summary_large_image', title, description, images }
  }
}

const Fact = ({ label, children }) => (
  <Box>
    <Text as="dt" fontSize="xs" color="fg.soft">
      {label}
    </Text>
    <Text as="dd" fontWeight="semibold">
      {children}
    </Text>
  </Box>
)

export default async function Project({ params }) {
  const { slug } = await params
  const lang = await getLang()
  const t = await getT()
  const project = getProject(slug, lang)
  if (!project) notFound()

  const at = PROJECT_SLUGS.indexOf(slug)
  const next = getProject(PROJECT_SLUGS[(at + 1) % PROJECT_SLUGS.length], lang)

  return (
    <>
      <Section>
        <Link
          asChild
          fontSize="sm"
          color="fg.soft"
          gap={1.5}
          mb={5}
          _hover={{ color: 'brand.fg', textDecoration: 'none' }}
        >
          <NextLink href={localePath('/works', lang)}>
            <IoArrowBack /> {t('All projects', 'Semua proyek')}
          </NextLink>
        </Link>

        <Card p={0} overflow="hidden">
          <Box p={{ base: 5, md: 9 }}>
            <Eyebrow>{project.category}</Eyebrow>
            <Heading
              as="h1"
              fontFamily="heading"
              fontWeight="semibold"
              fontSize={{ base: '4xl', md: '6xl' }}
              letterSpacing="-0.04em"
              lineHeight="1"
              mt={1}
              textWrap="balance"
              css={{ fontVariationSettings: "'SOFT' 50, 'opsz' 144" }}
            >
              {project.title}
            </Heading>
            <Text
              fontSize={{ base: 'md', md: 'xl' }}
              color="fg.soft"
              mt={4}
              maxW="56ch"
            >
              {project.tagline}
            </Text>
            <Flex
              as="dl"
              wrap="wrap"
              columnGap={{ base: 8, md: 12 }}
              rowGap={4}
              mt={7}
              align="center"
            >
              <Fact label={t('Company', 'Perusahaan')}>{project.company}</Fact>
              {project.role && (
                <Fact label={t('Role', 'Peran')}>{project.role}</Fact>
              )}
              <Fact label={t('Period', 'Periode')}>{project.period}</Fact>
            </Flex>
            {project.url && (
              <Button asChild borderRadius="full" mt={7}>
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  {t('Visit the website', 'Kunjungi website')} <IoOpenOutline />
                </a>
              </Button>
            )}
          </Box>
          <Box
            bg={{ base: project.tint.light, _dark: project.tint.dark }}
            borderTopWidth="2px"
            borderColor="border.ink"
            px={{ base: 4, md: 12 }}
            pt={{ base: 5, md: 10 }}
            // the window sinks into the bottom edge of the card
            css={{ '& > div': { marginBottom: '-18px' } }}
          >
            <BrowserFrame
              url={project.url ? new URL(project.url).host : project.title}
            >
              <Image
                src={project.cover.src}
                alt={project.cover.caption}
                width={project.cover.width}
                height={project.cover.height}
                priority
                sizes="(max-width: 1024px) 92vw, 880px"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </BrowserFrame>
          </Box>
        </Card>
      </Section>

      <Section>
        <Grid
          templateColumns={{ md: '1fr 1fr' }}
          gap={{ base: 4, md: 10 }}
          fontSize={{ base: 'md', md: 'lg' }}
          lineHeight="1.75"
        >
          {project.summary.map(text => (
            <Text key={text}>{text}</Text>
          ))}
        </Grid>
      </Section>

      <Section>
        <SectionTitle eyebrow={t('Pick one to see it', 'Pilih untuk melihat')}>
          {t('What it does', 'Yang bisa dilakukan')}
        </SectionTitle>
        <FeatureExplorer features={project.features} title={project.title} />
        {project.extra && (
          <Text color="fg.soft" mt={5} px={{ base: 4, md: 0 }}>
            {t('Also: ', 'Selain itu: ')}
            {project.extra}
          </Text>
        )}
      </Section>

      {project.flow && (
        <Section>
          <SectionTitle
            eyebrow={
              project.flow.ordered
                ? t('Step by step', 'Langkah demi langkah')
                : t('Under the hood', 'Di balik layar')
            }
          >
            {project.flow.title}
          </SectionTitle>
          <Flow steps={project.flow.steps} ordered={project.flow.ordered} />
        </Section>
      )}

      {project.contributions && (
        <Section>
          <SectionTitle
            eyebrow={t('My part in the team', 'Bagian saya di tim')}
          >
            {t('What I worked on', 'Yang saya kerjakan')}
          </SectionTitle>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
            {project.contributions.map(({ title, text }) => (
              <Card key={title} interactive display="flex" gap={4}>
                <Box color="brand.fg" flexShrink={0} pt={0.5}>
                  <GiCheckedShield size={26} />
                </Box>
                <Box minW={0}>
                  <Heading
                    as="h3"
                    fontFamily="heading"
                    fontWeight="semibold"
                    fontSize="xl"
                    letterSpacing="-0.02em"
                  >
                    {title}
                  </Heading>
                  <Text color="fg.soft" mt={1}>
                    {text}
                  </Text>
                </Box>
              </Card>
            ))}
          </SimpleGrid>
        </Section>
      )}

      {project.notes && (
        <Section>
          <SectionTitle eyebrow={t('Engineering notes', 'Catatan teknis')}>
            {t('How we solved it', 'Cara kami menyelesaikannya')}
          </SectionTitle>
          <Flex direction="column" gap={3}>
            {project.notes.map(({ title, text }, i) => (
              <Card
                as="details"
                key={title}
                className="faq-entry"
                open={i === 0}
                p={0}
              >
                <Flex
                  as="summary"
                  align="center"
                  justify="space-between"
                  gap={4}
                  px={{ base: 5, md: 6 }}
                  py={4}
                  cursor="pointer"
                  fontFamily="heading"
                  fontWeight="semibold"
                  fontSize={{ base: 'lg', md: 'xl' }}
                  letterSpacing="-0.02em"
                >
                  {title}
                  <Box
                    className="faq-toggle"
                    display="grid"
                    placeItems="center"
                    boxSize={8}
                    flexShrink={0}
                    borderRadius="full"
                    borderWidth="2px"
                    borderColor="border.ink"
                    fontFamily="body"
                    lineHeight="1"
                    aria-hidden="true"
                  >
                    +
                  </Box>
                </Flex>
                <Text
                  color="fg.soft"
                  px={{ base: 5, md: 6 }}
                  pb={5}
                  maxW="75ch"
                >
                  {text}
                </Text>
              </Card>
            ))}
          </Flex>
        </Section>
      )}

      <Section>
        <SectionTitle
          eyebrow={t('What the project runs on', 'Teknologi di proyek ini')}
        >
          Tech stack
        </SectionTitle>
        <Card p={0}>
          <Box as="dl">
            {project.stack.map(([group, names], i) => (
              <Grid
                key={group}
                templateColumns={{ base: '1fr', md: '190px 1fr' }}
                gap={{ base: 2, md: 4 }}
                px={{ base: 5, md: 6 }}
                py={4}
                borderTopWidth={i ? '1px' : 0}
                borderColor="border.card"
              >
                <Text as="dt" fontWeight="semibold">
                  {group}
                </Text>
                <Flex as="dd" wrap="wrap" gap={1.5}>
                  {names.map(name => (
                    <Box
                      as="span"
                      key={name}
                      px={3}
                      py={1}
                      borderRadius="full"
                      bg="brand.subtle"
                      fontSize="sm"
                      fontWeight="medium"
                    >
                      {name}
                    </Box>
                  ))}
                </Flex>
              </Grid>
            ))}
          </Box>
        </Card>
      </Section>

      <Section>
        <SectionTitle
          eyebrow={t(
            'Tap a picture to enlarge',
            'Ketuk gambar untuk memperbesar'
          )}
          mb={{ base: 3, md: 4 }}
        >
          {t('Screenshots', 'Galeri')}
        </SectionTitle>
        <Flex gap={2} color="fg.soft" fontSize="sm" mb={{ base: 5, md: 6 }}>
          <Box flexShrink={0} pt="3px">
            <IoInformationCircleOutline />
          </Box>
          {project.note}
        </Flex>
        <Gallery groups={project.gallery} title={project.title} />
      </Section>

      <Section mb="0">
        <Card
          asChild
          interactive
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          gap={4}
          bg="brand.solid"
          color="brand.contrast"
          p={{ base: 5, md: 8 }}
        >
          <NextLink href={localePath(`/works/${next.slug}`, lang)}>
            <Box minW={0}>
              <Text fontFamily="heading" fontStyle="italic">
                {t('Next project', 'Proyek berikutnya')}
              </Text>
              <Text
                fontFamily="heading"
                fontWeight="semibold"
                fontSize={{ base: '2xl', md: '4xl' }}
                letterSpacing="-0.03em"
                lineHeight="1.1"
              >
                {next.title}
              </Text>
            </Box>
            <Box flexShrink={0} fontSize="3xl">
              <IoArrowForward />
            </Box>
          </NextLink>
        </Card>
      </Section>
    </>
  )
}
