import { Box } from '@chakra-ui/react'
import Card from '../../../components/card'
import PageTitle from '../../../components/page-title'
import Section from '../../../components/section'
import LanternLights from '../../../components/games/lantern-lights'

export const metadata = { title: 'Lantern Lights' }

export default function LanternLightsPage() {
  return (
    <Box maxW="600px" mx="auto">
      <PageTitle parentHref="/games" parentLabel="All games">
        Lantern Lights
      </PageTitle>
      <Section mb="0">
        <Card p={{ base: 4, md: 6 }}>
          <LanternLights />
        </Card>
      </Section>
    </Box>
  )
}
