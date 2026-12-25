import { Box, Flex, Heading } from '@chakra-ui/react'
import { GiCrossedSwords } from 'react-icons/gi'
import { getT } from '../lib/lang'
import Eyebrow from './eyebrow'

// "Chapter II · Schooling & honours" + a big serif heading and a sword rule
const SectionTitle = async ({
  chapter,
  eyebrow,
  children,
  as = 'h2',
  ...props
}) => {
  const t = await getT()
  return (
    <Box mb={{ base: 6, md: 8 }} {...props}>
      {eyebrow && (
        <Eyebrow mb={1}>
          {chapter ? `${t('Chapter', 'Bab')} ${chapter} · ` : ''}
          {eyebrow}
        </Eyebrow>
      )}
      <Flex align="center" gap={4}>
        <Heading
          as={as}
          fontFamily="heading"
          fontWeight="semibold"
          fontSize={{ base: '3xl', md: '5xl' }}
          letterSpacing="-0.03em"
          lineHeight="1.05"
          css={{ fontVariationSettings: "'SOFT' 50, 'opsz' 144" }}
        >
          {children}
        </Heading>
        <Flex
          flex="1"
          align="center"
          gap={2}
          color="brand.fg"
          display={{ base: 'none', sm: 'flex' }}
          aria-hidden="true"
        >
          <Box flex="1" h="2px" bg="border.ink" opacity={0.8} />
          <GiCrossedSwords size={22} />
        </Flex>
      </Flex>
    </Box>
  )
}

export default SectionTitle
