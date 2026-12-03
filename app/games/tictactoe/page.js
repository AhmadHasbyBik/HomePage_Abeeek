import { Box } from '@chakra-ui/react'
import Card from '../../../components/card'
import PageTitle from '../../../components/page-title'
import Section from '../../../components/section'
import Board from '../../../components/games/board'

export const metadata = { title: 'Tic Tac Toe' }

export default function BoardPage() {
  return (
    <Box maxW="600px" mx="auto">
      <PageTitle parentHref="/games" parentLabel="All games">
        Tic Tac Toe
      </PageTitle>
      <Section mb="0">
        <Card p={{ base: 4, md: 6 }}>
          <Board />
        </Card>
      </Section>
    </Box>
  )
}
