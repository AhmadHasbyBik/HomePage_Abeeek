import { Box } from '@chakra-ui/react'
import Card from '../../../components/card'
import PageTitle from '../../../components/page-title'
import Section from '../../../components/section'
import DragonHunt from '../../../components/games/dragon-hunt'

export const metadata = { title: 'Dragon Hunt' }

export default function DragonHuntPage() {
  return (
    <Box maxW="600px" mx="auto">
      <PageTitle parentHref="/games" parentLabel="All games">
        Dragon Hunt
      </PageTitle>
      <Section mb="0">
        <Card p={{ base: 4, md: 6 }}>
          <DragonHunt />
        </Card>
      </Section>
    </Box>
  )
}
