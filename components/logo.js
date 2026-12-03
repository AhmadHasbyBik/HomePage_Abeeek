import NextLink from 'next/link'
import Image from 'next/image'
import { Box, Text } from '@chakra-ui/react'
import catIcon from '../public/abeeek.png'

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
        '& img': { transition: 'transform 300ms ease' },
        '&:hover img': { transform: 'rotate(-12deg) scale(1.08)' }
      }}
    >
      <Image
        src={catIcon}
        alt=""
        width={32}
        height={32}
        priority
        style={{ borderRadius: '9999px' }}
      />
      <Text
        as="span"
        fontFamily="heading"
        fontWeight="bold"
        fontSize="lg"
        letterSpacing="-0.02em"
      >
        Abeeek
      </Text>
    </Box>
  </NextLink>
)

export default Logo
