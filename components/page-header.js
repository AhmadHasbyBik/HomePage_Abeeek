import { Box, Grid, Heading, Text } from '@chakra-ui/react'
import Card from './card'
import Eyebrow from './eyebrow'
import LazyKnightScene from './knight-scene-lazy'

// Title panel + a small window onto the knight cat's island, for list pages
const PageHeader = ({ eyebrow, title, children }) => (
  <Grid
    templateColumns={{ base: '1fr', md: '1fr 300px' }}
    gap={{ base: 4, md: 5 }}
    mb={{ base: 10, md: 14 }}
  >
    <Card
      display="flex"
      flexDirection="column"
      justifyContent="flex-end"
      minH={{ md: '260px' }}
      p={{ base: 6, md: 8 }}
    >
      <Eyebrow mb={1}>{eyebrow}</Eyebrow>
      <Heading
        as="h1"
        fontFamily="heading"
        fontWeight="semibold"
        fontSize={{ base: '5xl', md: '7xl' }}
        letterSpacing="-0.04em"
        lineHeight="0.95"
        css={{ fontVariationSettings: "'SOFT' 50, 'opsz' 144" }}
      >
        {title}
      </Heading>
      {children && (
        <Text color="fg.soft" mt={4} maxW="48ch">
          {children}
        </Text>
      )}
    </Card>
    <Card
      p={0}
      minH={{ base: '240px', md: '260px' }}
      overflow="hidden"
      bg="bg.hero"
    >
      <Box className="scene-sky" position="absolute" inset={0} />
      <Box className="scene-stars" />
      <LazyKnightScene padTop={10} padBottom={10} />
    </Card>
  </Grid>
)

export default PageHeader
