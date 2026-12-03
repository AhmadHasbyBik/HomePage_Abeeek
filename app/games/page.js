import { SimpleGrid } from '@chakra-ui/react'
import PageHeader from '../../components/page-header'
import Section from '../../components/section'
import { GridItem } from '../../components/grid-item'
import { games } from '../../lib/games'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

export const metadata = { title: 'Games' }

export default function Games() {
  return (
    <>
      <Section mb="0">
        <PageHeader eyebrow="Side quests" title="Games">
          Small browser games built with React. Play with a keyboard or on a
          touch screen.
        </PageHeader>
      </Section>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
        {games.map((game, i) => (
          <Section key={game.id} delay={i * 0.08} mb="0">
            <GridItem
              href={`/games/${game.id}`}
              title={game.title}
              thumbnail={game.thumbnail}
              label={`Quest ${ROMAN[i] ?? i + 1}`}
            >
              {game.description}
            </GridItem>
          </Section>
        ))}
      </SimpleGrid>
    </>
  )
}
