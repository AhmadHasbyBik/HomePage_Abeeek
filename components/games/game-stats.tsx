import { Box, SimpleGrid, Text } from '@chakra-ui/react'
import type { ReactNode } from 'react'

export type Stat = { label: string; value: ReactNode; highlight?: boolean }

// Row of small stat tiles shown above each game
export default function GameStats({ stats }: { stats: Stat[] }) {
  return (
    <SimpleGrid columns={stats.length} gap={2} mb={4}>
      {stats.map(stat => (
        <Box
          key={stat.label}
          textAlign="center"
          py={2}
          px={1}
          borderRadius="xl"
          borderWidth="2px"
          borderColor="border.ink"
          bg={stat.highlight ? 'brand.solid' : 'bg.card'}
          color={stat.highlight ? 'brand.contrast' : undefined}
          transition="all 0.2s"
        >
          <Text
            fontSize="xs"
            fontWeight="semibold"
            opacity={0.75}
            textTransform="uppercase"
            letterSpacing="wider"
          >
            {stat.label}
          </Text>
          <Text
            fontSize="xl"
            fontWeight="bold"
            fontFamily="heading"
            lineHeight="short"
          >
            {stat.value}
          </Text>
        </Box>
      ))}
    </SimpleGrid>
  )
}
