import NextLink from 'next/link'
import Image from 'next/image'
import { Box, Button, Heading, Text } from '@chakra-ui/react'
import Card from '../../components/card'
import { localePath } from '../../lib/i18n'
import { getLang, getT } from '../../lib/lang'
import catIcon from '../../public/knight-cat-icon.png'

export default async function NotFound() {
  const lang = await getLang()
  const t = await getT()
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
          {t('The dragon took this page', 'Halaman ini dibawa naga')}
        </Heading>
        <Text color="fg.soft" mt={2} mb={6}>
          {t(
            "Our knight is on it. Meanwhile, let's head back to the castle.",
            'Kesatria kami sedang mengejarnya. Sementara itu, mari kembali ke kastel.'
          )}
        </Text>
        <Button asChild borderRadius="full">
          <NextLink href={localePath('/', lang)}>
            {t('Return home', 'Kembali ke beranda')}
          </NextLink>
        </Button>
      </Card>
    </Box>
  )
}
