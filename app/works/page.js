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
import Card from '../../components/card'
import PageHeader from '../../components/page-header'
import Section from '../../components/section'
import { GridItem } from '../../components/grid-item'
import { projects } from '../../lib/projects'
import { links } from '../../lib/site'

export const metadata = { title: 'Projects' }

export default function Works() {
  return (
    <>
      <Section mb="0">
        <PageHeader eyebrow="The scrolls" title="Projects">
          Things I&apos;ve designed and built, from web apps to AI experiments.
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
                    The scrolls are still being written
                  </EmptyState.Title>
                  <EmptyState.Description color="fg.soft">
                    I&apos;m curating my latest work. Meanwhile, check out my
                    GitHub or play a game.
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
                    <NextLink href="/games">
                      <IoGameController /> Games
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
                href={`/works/${project.id}`}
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
