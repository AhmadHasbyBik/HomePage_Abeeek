import { Box } from '@chakra-ui/react'

// Storybook panel: solid paper, ink outline and a hard offset shadow
const Card = ({ interactive, ...props }) => (
  <Box
    position="relative"
    minW={0}
    bg="bg.card"
    borderWidth="2px"
    borderColor="border.ink"
    borderRadius="20px"
    p={{ base: 5, md: 6 }}
    boxShadow="card"
    transition="transform 0.2s ease, box-shadow 0.2s ease"
    _hover={
      interactive
        ? { transform: 'translate(-3px, -3px)', boxShadow: 'cardHover' }
        : undefined
    }
    {...props}
  />
)

export default Card
