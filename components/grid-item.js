import NextLink from 'next/link'
import Image from 'next/image'
import { Box, Flex, LinkBox, LinkOverlay, Text } from '@chakra-ui/react'
import { IoArrowForward } from 'react-icons/io5'

export const GridItem = ({ children, href, title, thumbnail, label }) => (
  <LinkBox
    as="article"
    h="full"
    bg="bg.card"
    borderWidth="1px"
    borderColor="border.card"
    borderRadius="3xl"
    overflow="hidden"
    backdropFilter="blur(14px)"
    transition="transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s"
    css={{
      '& .thumb img': { transition: 'transform 0.5s ease' },
      '&:hover .thumb img': { transform: 'scale(1.05)' },
      '& .go': { transition: 'transform 0.25s ease' },
      '&:hover .go': { transform: 'translateX(4px)' }
    }}
    _hover={{
      transform: 'translateY(-4px)',
      borderColor: 'brand.border',
      boxShadow: '0 18px 50px -24px rgba(224,106,125,0.55)'
    }}
  >
    <Box
      className="thumb"
      overflow="hidden"
      aspectRatio={16 / 10}
      bg="brand.subtle"
    >
      <Image
        src={thumbnail}
        alt=""
        placeholder="blur"
        sizes="(max-width: 768px) 100vw, 480px"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </Box>
    <Flex p={5} align="flex-end" justify="space-between" gap={4}>
      <Box>
        {label && (
          <Text fontFamily="mono" fontSize="xs" color="brand.fg" mb={1}>
            {label}
          </Text>
        )}
        <LinkOverlay asChild>
          <NextLink href={href} scroll={false}>
            <Text
              fontSize="xl"
              fontFamily="heading"
              fontWeight="bold"
              letterSpacing="-0.02em"
            >
              {title}
            </Text>
          </NextLink>
        </LinkOverlay>
        <Text fontSize="sm" color="fg.soft" mt={1}>
          {children}
        </Text>
      </Box>
      <Box
        className="go"
        display="grid"
        placeItems="center"
        boxSize={10}
        borderRadius="full"
        bg="brand.solid"
        color="brand.contrast"
        flexShrink={0}
      >
        <IoArrowForward />
      </Box>
    </Flex>
  </LinkBox>
)
