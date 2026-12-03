import { Box, Flex } from '@chakra-ui/react'
import { GiSparkles } from 'react-icons/gi'

// A rose ribbon of skills drifting across; the second copy loops seamlessly
const Marquee = ({ items, speed = 60 }) => (
  <Box
    className="ribbon"
    aria-hidden="true"
    mx={{ base: -4, md: -6 }}
    bg="brand.solid"
    color="brand.contrast"
    borderYWidth="2px"
    borderColor="border.ink"
    py={{ base: 2.5, md: 3 }}
  >
    <Box className="ribbon-track" style={{ animationDuration: `${speed}s` }}>
      {[0, 1].map(copy => (
        <Flex key={copy} align="center" flexShrink={0}>
          {items.map(({ name, icon: ItemIcon }) => (
            <Flex
              key={`${copy}-${name}`}
              align="center"
              gap={2.5}
              px={{ base: 3, md: 4 }}
              fontFamily="heading"
              fontStyle="italic"
              fontWeight="medium"
              fontSize={{ base: 'lg', md: '2xl' }}
              whiteSpace="nowrap"
            >
              <ItemIcon size={18} />
              {name}
              <Box as="span" ml={{ base: 3, md: 4 }} opacity={0.6}>
                <GiSparkles size={14} />
              </Box>
            </Flex>
          ))}
        </Flex>
      ))}
    </Box>
  </Box>
)

export default Marquee
