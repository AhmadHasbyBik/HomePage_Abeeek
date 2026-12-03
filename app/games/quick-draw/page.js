import { Box } from '@chakra-ui/react'
import Card from '../../../components/card'
import PageTitle from '../../../components/page-title'
import Section from '../../../components/section'
import QuickDraw from '../../../components/games/quick-draw'

export const metadata = { title: 'Quick Draw' }

export default function QuickDrawPage() {
  return (
    <Box maxW="600px" mx="auto">
      <PageTitle parentHref="/games" parentLabel="All games">
        Quick Draw
      </PageTitle>
      <Section mb="0">
        <Card p={{ base: 4, md: 6 }}>
          <QuickDraw />
        </Card>
      </Section>
    </Box>
  )
}
