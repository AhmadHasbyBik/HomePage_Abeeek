import { Badge, Box, List, Text } from '@chakra-ui/react'
import { IoAdd } from 'react-icons/io5'
import Card from './card'

// Expandable rows (native <details>, works without JavaScript)
const Experience = ({ items }) => (
  <Card p={0} overflow="hidden">
    {items.map((exp, i) => (
      <Box
        as="details"
        key={`${exp.company}-${exp.role}-${exp.period}`}
        className="xp-row"
        open={i === 0}
        borderTopWidth={i === 0 ? 0 : '1px'}
        borderColor="border.card"
      >
        <Box
          as="summary"
          display="grid"
          gridTemplateColumns={{ base: '1fr auto', md: '150px 1fr auto' }}
          alignItems="center"
          gap={{ base: 3, md: 5 }}
          px={{ base: 5, md: 6 }}
          py={4}
          cursor="pointer"
          transition="background 0.2s"
          _hover={{ bg: 'brand.subtle' }}
        >
          <Text
            fontFamily="mono"
            fontSize="xs"
            color="fg.soft"
            display={{ base: 'none', md: 'block' }}
          >
            {exp.period}
          </Text>
          <Box minW={0}>
            <Text fontWeight="semibold" lineHeight="short">
              {exp.role}
            </Text>
            <Box
              display="flex"
              alignItems="center"
              gap={2}
              mt={1}
              flexWrap="wrap"
            >
              <Text fontSize="sm" color="brand.fg" fontWeight="medium">
                {exp.company}
              </Text>
              <Badge variant="outline" borderRadius="full" px={2} size="sm">
                {exp.type}
              </Badge>
              <Text
                fontFamily="mono"
                fontSize="xs"
                color="fg.soft"
                display={{ base: 'block', md: 'none' }}
              >
                {exp.period}
              </Text>
            </Box>
          </Box>
          <Box
            className="xp-icon"
            display="grid"
            placeItems="center"
            boxSize={8}
            borderRadius="full"
            borderWidth="1px"
            borderColor="border.card"
            color="brand.fg"
          >
            <IoAdd />
          </Box>
        </Box>
        <Box
          px={{ base: 5, md: 6 }}
          pl={{ md: 'calc(150px + 1.25rem + 1.5rem)' }}
          pb={5}
        >
          <List.Root ps={4} gap={1.5} fontSize="sm" color="fg.soft">
            {exp.points.map(point => (
              <List.Item key={point} _marker={{ color: 'brand.400' }}>
                {point}
              </List.Item>
            ))}
          </List.Root>
        </Box>
      </Box>
    ))}
  </Card>
)

export default Experience
