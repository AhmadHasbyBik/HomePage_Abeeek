import NextLink from 'next/link'
import Image from 'next/image'
import { Box, Button, Heading, Text } from '@chakra-ui/react'
import Card from '../components/card'
import catIcon from '../public/abeeek.png'

export const metadata = { title: 'Not found' }

export default function NotFound() {
  return (
    <Box maxW="560px" mx="auto">
      <Card textAlign="center" py={12}>
        <Box display="inline-block" mb={4}>
          <Image
            src={catIcon}
            alt=""
            width={96}
            height={96}
            style={{ borderRadius: '9999px' }}
          />
        </Box>
        <Text
          className="disco-text"
          fontSize="6xl"
          fontFamily="heading"
          fontWeight="bold"
          lineHeight="1"
        >
          404
        </Text>
        <Heading as="h1" fontFamily="heading" fontSize="2xl" mt={3}>
          This page wandered off
        </Heading>
        <Text color="fg.soft" mt={2} mb={6}>
          Like cats do. Let&apos;s get you back home.
        </Text>
        <Button asChild borderRadius="full">
          <NextLink href="/">Return to home</NextLink>
        </Button>
      </Card>
    </Box>
  )
}
