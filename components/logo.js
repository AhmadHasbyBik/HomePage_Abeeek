import NextLink from 'next/link'
import Image from 'next/image'
import { Box, Text } from '@chakra-ui/react'
import catIcon from '../public/knight-cat-icon.png'

const Logo = () => (
  <NextLink href="/" scroll={false} aria-label="Abeeek, home">
    <Box
      as="span"
      display="inline-flex"
      alignItems="center"
      gap={2}
      h="40px"
      pr={1}
      css={{
        '& .logo-img': { transition: 'transform 300ms ease' },
        '&:hover .logo-img': { transform: 'rotate(-10deg) scale(1.08)' }
      }}
    >
      <Box
        className="logo-img"
        boxSize="34px"
        borderRadius="full"
        borderWidth="2px"
        borderColor="border.ink"
        overflow="hidden"
        bg="brand.solid"
        flexShrink={0}
      >
        <Image
          src={catIcon}
          alt=""
          width={34}
          height={34}
          priority
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Box>
      <Text
        as="span"
        fontFamily="heading"
        fontWeight="semibold"
        fontStyle="italic"
        fontSize="xl"
        letterSpacing="-0.02em"
        css={{ fontVariationSettings: "'SOFT' 100, 'WONK' 1" }}
      >
        Abeeek
      </Text>
    </Box>
  </NextLink>
)

export default Logo
