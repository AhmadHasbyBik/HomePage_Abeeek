import NextLink from 'next/link'
import {
  Button,
  EmptyState,
  HStack,
  SimpleGrid,
  VStack
} from '@chakra-ui/react'
import { IoGameController, IoLogoGithub } from 'react-icons/io5'
import { GiScrollUnfurled } from 'react-icons/gi'
import Card from '../../../components/card'
import PageHeader from '../../../components/page-header'
import Section from '../../../components/section'
import { GridItem } from '../../../components/grid-item'
import { alternates, localePath } from '../../../lib/i18n'
import { getLang, getT } from '../../../lib/lang'
import { projects } from '../../../lib/projects'
import { links } from '../../../lib/site'

export async function generateMetadata() {
  const t = await getT()
  return {
    title: t('Projects', 'Proyek'),
    alternates: alternates('/works', await getLang())
  }
}

export default async function Works() {
  const lang = await getLang()
  const t = await getT()
  return (
    <>
      <Section mb="0">
        <PageHeader
          eyebrow={t('The scrolls', 'Gulungan naskah')}
          title={t('Projects', 'Proyek')}
        >
          {t(
            "Things I've designed and built, from web apps to AI experiments.",
            'Yang pernah saya rancang dan bangun, dari aplikasi web sampai eksperimen AI.'
          )}
        </PageHeader>
      </Section>

      {projects.length === 0 ? (
        <Section mb="0">
          <Card py={{ base: 10, md: 14 }}>
            <EmptyState.Root size="md">
              <EmptyState.Content>
                <EmptyState.Indicator color="brand.fg">
                  <GiScrollUnfurled />
                </EmptyState.Indicator>
                <VStack textAlign="center">
                  <EmptyState.Title
                    fontFamily="heading"
                    fontWeight="semibold"
                    fontSize="2xl"
                  >
                    {t(
                      'The scrolls are still being written',
                      'Naskahnya masih ditulis'
                    )}
                  </EmptyState.Title>
                  <EmptyState.Description color="fg.soft">
                    {t(
                      "I'm curating my latest work. Meanwhile, check out my GitHub or play a game.",
                      'Saya sedang memilih karya terbaru. Sementara itu, lihat GitHub saya atau main game.'
                    )}
                  </EmptyState.Description>
                </VStack>
                <HStack gap={2} flexWrap="wrap" justify="center">
                  <Button asChild size="sm" borderRadius="full">
                    <a
                      href={links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <IoLogoGithub /> GitHub
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    borderRadius="full"
                    variant="outline"
                  >
                    <NextLink href={localePath('/games', lang)}>
                      <IoGameController /> {t('Games', 'Game')}
                    </NextLink>
                  </Button>
                </HStack>
              </EmptyState.Content>
            </EmptyState.Root>
          </Card>
        </Section>
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
          {projects.map((project, i) => (
            <Section key={project.id} delay={i * 0.08} mb="0">
              <GridItem
                href={localePath(`/works/${project.id}`, lang)}
                title={project.title}
                thumbnail={project.thumbnail}
                label={project.category}
              >
                {project.description}
              </GridItem>
            </Section>
          ))}
        </SimpleGrid>
      )}
    </>
  )
}
