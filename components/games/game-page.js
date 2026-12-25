import { Box } from '@chakra-ui/react'
import Card from '../card'
import PageTitle from '../page-title'
import Section from '../section'
import { getGames } from '../../lib/games'
import { alternates, localePath } from '../../lib/i18n'
import { getLang, getT } from '../../lib/lang'

const findGame = (id, lang) => getGames(lang).find(game => game.id === id)

export const gameMetadata = async id => {
  const lang = await getLang()
  return {
    title: findGame(id, lang).title,
    alternates: alternates(`/games/${id}`, lang)
  }
}

// Frame around a single game: back link, title and card
export default async function GamePage({ id, children }) {
  const lang = await getLang()
  const t = await getT()
  return (
    <Box maxW="600px" mx="auto">
      <PageTitle
        parentHref={localePath('/games', lang)}
        parentLabel={t('All games', 'Semua game')}
      >
        {findGame(id, lang).title}
      </PageTitle>
      <Section mb="0">
        <Card p={{ base: 4, md: 6 }}>{children}</Card>
      </Section>
    </Box>
  )
}
