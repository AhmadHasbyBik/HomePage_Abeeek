'use client'

import { useId } from 'react'
import { motion } from 'motion/react'
import { Box, Flex } from '@chakra-ui/react'

// Row of pill buttons with a highlight that slides to the chosen one
const FilterTabs = ({ label, options, value, onChange, ...props }) => {
  const id = useId()
  return (
    <Flex
      role="group"
      aria-label={label}
      gap={1}
      p={1}
      w="fit-content"
      maxW="full"
      overflowX="auto"
      bg="bg.card"
      borderWidth="2px"
      borderColor="border.ink"
      borderRadius="full"
      boxShadow="chip"
      css={{
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': { display: 'none' }
      }}
      {...props}
    >
      {options.map(option => {
        const active = option.value === value
        return (
          <Box
            as="button"
            type="button"
            key={option.value}
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            position="relative"
            flexShrink={0}
            px={{ base: 3.5, md: 4 }}
            py={1.5}
            borderRadius="full"
            fontSize="sm"
            fontWeight="semibold"
            whiteSpace="nowrap"
            cursor="pointer"
            color={active ? 'brand.contrast' : 'fg.page'}
            _hover={{ bg: active ? undefined : 'brand.subtle' }}
          >
            {active && (
              <motion.span
                layoutId={id}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 999,
                  background: 'var(--chakra-colors-brand-solid)'
                }}
              />
            )}
            <Box as="span" position="relative">
              {option.label}
              <Box as="span" ml={1.5} fontSize="xs" opacity={0.65}>
                {option.count}
              </Box>
            </Box>
          </Box>
        )
      })}
    </Flex>
  )
}

export default FilterTabs
