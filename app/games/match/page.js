import { Box } from '@chakra-ui/react'
import Card from '../../../components/card'
import PageTitle from '../../../components/page-title'
import Section from '../../../components/section'
import Matching from '../../../components/games/matching'

export const metadata = { title: 'Matching Objects' }

export default function MatchingPage() {
  return (
    <Box maxW="600px" mx="auto">
      <PageTitle parentHref="/games" parentLabel="All games">
        Matching Objects
      </PageTitle>
      <Section mb="0">
        <Card p={{ base: 4, md: 6 }}>
          <Matching />
        </Card>
      </Section>
    </Box>
  )
}
