import NextLink from 'next/link'
import { Box, Heading, Link } from '@chakra-ui/react'
import { IoArrowBack } from 'react-icons/io5'
import Eyebrow from './eyebrow'

// Back link + title for a single game page
const PageTitle = ({ parentHref, parentLabel, children }) => (
  <Box mb={6}>
    <Link
      asChild
      fontSize="sm"
      color="fg.soft"
      gap={1.5}
      _hover={{ color: 'brand.fg', textDecoration: 'none' }}
    >
      <NextLink href={parentHref}>
        <IoArrowBack /> {parentLabel}
      </NextLink>
    </Link>
    <Eyebrow mt={4}>Game</Eyebrow>
    <Heading
      as="h1"
      fontFamily="heading"
      fontWeight="bold"
      fontSize={{ base: '3xl', md: '4xl' }}
      letterSpacing="-0.04em"
    >
      {children}
    </Heading>
  </Box>
)

export default PageTitle
