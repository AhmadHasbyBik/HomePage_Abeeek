import { Box } from '@chakra-ui/react'
import Card from '../../../components/card'
import PageTitle from '../../../components/page-title'
import Section from '../../../components/section'
import RoyalSignals from '../../../components/games/royal-signals'

export const metadata = { title: 'Royal Signals' }

export default function RoyalSignalsPage() {
  return (
    <Box maxW="600px" mx="auto">
      <PageTitle parentHref="/games" parentLabel="All games">
        Royal Signals
      </PageTitle>
      <Section mb="0">
        <Card p={{ base: 4, md: 6 }}>
          <RoyalSignals />
        </Card>
      </Section>
    </Box>
  )
}
