import { Box, HStack, Text } from '@chakra-ui/react'
import { GiCrown, GiCutDiamond, GiFeather } from 'react-icons/gi'

export const TIER_STYLE = {
  Basic: { bg: '#2f9e7a', fg: '#fff', icon: GiFeather },
  Pro: {
    bg: 'var(--chakra-colors-brand-300)',
    fg: '#1f1720',
    icon: GiCutDiamond
  },
  Enterprise: { bg: '#d4a72c', fg: '#1f1720', icon: GiCrown }
}

export const TierBadge = ({ tier, ...props }) => {
  const { bg, fg, icon: TierIcon } = TIER_STYLE[tier]
  return (
    <HStack
      as="span"
      display="inline-flex"
      w="fit-content"
      gap={1}
      px={2.5}
      py={0.5}
      borderRadius="full"
      borderWidth="1.5px"
      borderColor="ink"
      fontSize="2xs"
      fontWeight="bold"
      letterSpacing="0.08em"
      textTransform="uppercase"
      style={{ background: bg, color: fg }}
      flexShrink={0}
      {...props}
    >
      <TierIcon size={11} />
      {tier}
    </HStack>
  )
}

// "Website kopi *seduhan pertama.*" -> the starred part in italic serif
export const Emph = ({ text, color = 'brand.fg' }) =>
  text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith('*') ? (
      <Text
        as="em"
        key={i}
        fontFamily="heading"
        fontStyle="italic"
        fontWeight="semibold"
        color={color}
      >
        {part.slice(1, -1)}
      </Text>
    ) : (
      part
    )
  )

// Small ink-outlined chip
export const Chip = ({ icon: ChipIcon, children, ...props }) => (
  <HStack
    as="span"
    gap={1.5}
    px={3}
    py={1.5}
    bg="bg.card"
    borderWidth="2px"
    borderColor="border.ink"
    borderRadius="full"
    boxShadow="chip"
    fontSize={{ base: 'xs', md: 'sm' }}
    fontWeight="semibold"
    whiteSpace="nowrap"
    {...props}
  >
    {ChipIcon && (
      <Box as="span" display="inline-flex" color="brand.fg">
        <ChipIcon size={15} />
      </Box>
    )}
    {children}
  </HStack>
)
