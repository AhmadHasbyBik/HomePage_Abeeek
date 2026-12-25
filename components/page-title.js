import NextLink from 'next/link'
import { Box, Heading, Link } from '@chakra-ui/react'
import { IoArrowBack } from 'react-icons/io5'
import { getT } from '../lib/lang'
import Eyebrow from './eyebrow'

// Back link + title for a single game page
const PageTitle = async ({ parentHref, parentLabel, children }) => {
  const t = await getT()
  return (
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
      <Eyebrow mt={4}>{t('A side quest', 'Misi sampingan')}</Eyebrow>
      <Heading
        as="h1"
        fontFamily="heading"
        fontWeight="semibold"
        fontSize={{ base: '4xl', md: '5xl' }}
        lineHeight="1"
        letterSpacing="-0.04em"
      >
        {children}
      </Heading>
    </Box>
  )
}

export default PageTitle
