import { Box, Flex, List, Text } from '@chakra-ui/react'
import { IoAdd } from 'react-icons/io5'

import { getT } from '../lib/lang'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

// The chronicle: a wax seal per role, linked by a dashed thread, each entry
// an expandable page (native <details>, works without JavaScript)
const Experience = async ({ items }) => {
  const t = await getT()
  return (
    <Box
      as="ol"
      className="chronicle-rail"
      position="relative"
      listStyleType="none"
      display="grid"
      gap={{ base: 4, md: 5 }}
      css={{
        '--rail-x': '19px',
        '@media (min-width: 48em)': { '--rail-x': '27px' }
      }}
    >
      {items.map((exp, i) => (
        <Box
          as="li"
          key={`${exp.company}-${exp.role}-${exp.period}`}
          display="grid"
          gridTemplateColumns={{ base: '40px 1fr', md: '56px 1fr' }}
          gap={{ base: 3, md: 5 }}
          alignItems="start"
        >
          {/* Seal */}
          <Box
            position="relative"
            display="grid"
            placeItems="center"
            boxSize={{ base: '40px', md: '56px' }}
            mt={{ base: 3, md: 3 }}
            borderRadius="full"
            borderWidth="2px"
            borderColor="border.ink"
            bg={i === 0 ? 'brand.solid' : 'bg.card'}
            color={i === 0 ? 'brand.contrast' : 'fg.page'}
            boxShadow="chip"
            fontFamily="heading"
            fontWeight="semibold"
            fontStyle="italic"
            fontSize={{ base: 'sm', md: 'lg' }}
            aria-hidden="true"
          >
            {ROMAN[items.length - 1 - i] ?? items.length - i}
          </Box>

          {/* Page */}
          <Box
            as="details"
            className="chronicle-entry"
            open={i === 0}
            minW={0}
            bg="bg.card"
            borderWidth="2px"
            borderColor="border.ink"
            borderRadius="18px"
            boxShadow="card"
            transition="transform 0.2s, box-shadow 0.2s"
            _hover={{
              transform: 'translate(-2px, -2px)',
              boxShadow: 'cardHover'
            }}
          >
            <Box
              as="summary"
              display="grid"
              gridTemplateColumns="1fr auto"
              alignItems="center"
              gap={3}
              px={{ base: 4, md: 6 }}
              py={{ base: 3.5, md: 4 }}
              cursor="pointer"
            >
              <Box minW={0}>
                <Text
                  fontSize="xs"
                  fontWeight="semibold"
                  textTransform="uppercase"
                  letterSpacing="0.12em"
                  color="fg.soft"
                >
                  {exp.period}
                </Text>
                <Text
                  fontFamily="heading"
                  fontWeight="semibold"
                  fontSize={{ base: 'lg', md: '2xl' }}
                  lineHeight="1.15"
                  letterSpacing="-0.02em"
                  mt={0.5}
                >
                  {exp.role}
                </Text>
                <Flex align="center" gap={2} mt={1.5} flexWrap="wrap">
                  <Text
                    fontFamily="heading"
                    fontStyle="italic"
                    fontSize={{ base: 'md', md: 'lg' }}
                    color="brand.fg"
                  >
                    {t('at', 'di')} {exp.company}
                  </Text>
                  <Box
                    as="span"
                    px={2}
                    py={0.5}
                    borderRadius="full"
                    borderWidth="1.5px"
                    borderColor="border.ink"
                    fontSize="2xs"
                    fontWeight="bold"
                    textTransform="uppercase"
                    letterSpacing="0.08em"
                    bg={
                      exp.type === 'Freelance' ? 'brand.subtle' : 'transparent'
                    }
                  >
                    {exp.type}
                  </Box>
                </Flex>
              </Box>
              <Box
                className="chronicle-toggle"
                display="grid"
                placeItems="center"
                boxSize={9}
                borderRadius="full"
                borderWidth="2px"
                borderColor="border.ink"
                bg="brand.solid"
                color="brand.contrast"
                flexShrink={0}
              >
                <IoAdd size={18} />
              </Box>
            </Box>
            <Box
              mx={{ base: 4, md: 6 }}
              pt={3}
              pb={5}
              borderTopWidth="1.5px"
              borderTopStyle="dashed"
              borderColor="border.card"
            >
              <List.Root ps={4} gap={2} fontSize="sm" lineHeight="1.7">
                {exp.points.map(point => (
                  <List.Item key={point} _marker={{ color: 'brand.500' }}>
                    {point}
                  </List.Item>
                ))}
              </List.Root>
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  )
}

export default Experience
