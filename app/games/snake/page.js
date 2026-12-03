import { Box } from '@chakra-ui/react'
import Card from '../../../components/card'
import PageTitle from '../../../components/page-title'
import Section from '../../../components/section'
import Snake from '../../../components/games/snake'

export const metadata = { title: 'Snake' }

export default function SnakePage() {
  return (
    <Box maxW="600px" mx="auto">
      <PageTitle parentHref="/games" parentLabel="All games">
        Snake
      </PageTitle>
      <Section mb="0">
        <Card p={{ base: 4, md: 6 }}>
          <Snake />
        </Card>
      </Section>
    </Box>
  )
}
