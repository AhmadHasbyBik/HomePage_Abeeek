import { Box } from '@chakra-ui/react'
import Card from '../../../components/card'
import PageTitle from '../../../components/page-title'
import Section from '../../../components/section'
import GoblinSmash from '../../../components/games/goblin-smash'

export const metadata = { title: 'Goblin Smash' }

export default function GoblinSmashPage() {
  return (
    <Box maxW="600px" mx="auto">
      <PageTitle parentHref="/games" parentLabel="All games">
        Goblin Smash
      </PageTitle>
      <Section mb="0">
        <Card p={{ base: 4, md: 6 }}>
          <GoblinSmash />
        </Card>
      </Section>
    </Box>
  )
}
