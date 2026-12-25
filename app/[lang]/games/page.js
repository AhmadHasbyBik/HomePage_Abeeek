import { SimpleGrid } from '@chakra-ui/react'
import PageHeader from '../../../components/page-header'
import Section from '../../../components/section'
import { GridItem } from '../../../components/grid-item'
import { alternates, localePath } from '../../../lib/i18n'
import { getLang, getT } from '../../../lib/lang'
import { getGames } from '../../../lib/games'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

export async function generateMetadata() {
  const t = await getT()
  return {
    title: t('Games', 'Game'),
    alternates: alternates('/games', await getLang())
  }
}

export default async function Games() {
  const lang = await getLang()
  const t = await getT()
  return (
    <>
      <Section mb="0">
        <PageHeader
          eyebrow={t('Side quests', 'Misi sampingan')}
          title={t('Games', 'Game')}
        >
          {t(
            'Small browser games built with React. Play with a keyboard or on a touch screen.',
            'Game browser kecil yang dibuat dengan React. Mainkan dengan keyboard atau layar sentuh.'
          )}
        </PageHeader>
      </Section>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
        {getGames(lang).map((game, i) => (
          <Section key={game.id} delay={i * 0.08} mb="0">
            <GridItem
              href={localePath(`/games/${game.id}`, lang)}
              title={game.title}
              thumbnail={game.thumbnail}
              label={`${t('Quest', 'Misi')} ${ROMAN[i] ?? i + 1}`}
            >
              {game.description}
            </GridItem>
          </Section>
        ))}
      </SimpleGrid>
    </>
  )
}
