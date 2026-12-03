import { Grid, Heading, Text } from '@chakra-ui/react'
import Card from './card'
import Eyebrow from './eyebrow'
import LazyVoxelCat from './voxel-cat-lazy'

// Title tile + a small 3D cat tile, used on list pages
const PageHeader = ({ eyebrow, title, children }) => (
  <Grid templateColumns={{ base: '1fr', md: '1fr 280px' }} gap={4} mb={10}>
    <Card
      display="flex"
      flexDirection="column"
      justifyContent="flex-end"
      minH={{ md: '240px' }}
    >
      <Eyebrow mb={2}>{eyebrow}</Eyebrow>
      <Heading
        as="h1"
        fontFamily="heading"
        fontWeight="bold"
        fontSize={{ base: '4xl', md: '5xl' }}
        letterSpacing="-0.04em"
        lineHeight="1"
      >
        {title}
      </Heading>
      {children && (
        <Text color="fg.soft" mt={3} maxW="48ch">
          {children}
        </Text>
      )}
    </Card>
    <Card p={0} minH={{ base: '220px', md: '240px' }} overflow="hidden">
      <LazyVoxelCat padTop={16} padBottom={16} />
    </Card>
  </Grid>
)

export default PageHeader
