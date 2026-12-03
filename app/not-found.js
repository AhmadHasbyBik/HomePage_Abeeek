import NextLink from 'next/link'
import Image from 'next/image'
import { Box, Button, Heading, Text } from '@chakra-ui/react'
import Card from '../components/card'
import catIcon from '../public/knight-cat-icon.png'

export const metadata = { title: 'Not found' }

export default function NotFound() {
  return (
    <Box maxW="560px" mx="auto">
      <Card textAlign="center" py={12}>
        <Box
          display="inline-block"
          mb={4}
          boxSize="104px"
          borderRadius="full"
          overflow="hidden"
          borderWidth="2px"
          borderColor="border.ink"
          boxShadow="card"
        >
          <Image
            src={catIcon}
            alt=""
            width={104}
            height={104}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Box>
        <Text
          fontSize={{ base: '7xl', md: '8xl' }}
          fontFamily="heading"
          fontWeight="semibold"
          fontStyle="italic"
          lineHeight="1"
          color="brand.fg"
        >
          404
        </Text>
        <Heading
          as="h1"
          fontFamily="heading"
          fontWeight="semibold"
          fontSize="3xl"
          mt={3}
        >
          The dragon took this page
        </Heading>
        <Text color="fg.soft" mt={2} mb={6}>
          Our knight is on it. Meanwhile, let&apos;s head back to the castle.
        </Text>
        <Button asChild borderRadius="full">
          <NextLink href="/">Return home</NextLink>
        </Button>
      </Card>
    </Box>
  )
}
