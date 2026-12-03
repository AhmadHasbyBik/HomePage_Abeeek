import { Box } from '@chakra-ui/react'

// Bento tile used across the site
const Card = ({ interactive, ...props }) => (
  <Box
    position="relative"
    minW={0}
    bg="bg.card"
    borderWidth="1px"
    borderColor="border.card"
    borderRadius="3xl"
    backdropFilter="blur(14px)"
    p={{ base: 5, md: 6 }}
    boxShadow="0 1px 0 rgba(255,255,255,0.06) inset, 0 12px 40px -24px rgba(29,23,32,0.35)"
    transition="border-color 0.25s, transform 0.25s, box-shadow 0.25s"
    _hover={
      interactive
        ? {
            borderColor: 'brand.border',
            transform: 'translateY(-3px)',
            boxShadow: '0 18px 50px -24px rgba(224,106,125,0.55)'
          }
        : undefined
    }
    {...props}
  />
)

export default Card
