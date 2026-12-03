import NextLink from 'next/link'
import Image from 'next/image'
import { Box, Flex, LinkBox, LinkOverlay, Text } from '@chakra-ui/react'
import { IoArrowForward } from 'react-icons/io5'

export const GridItem = ({ children, href, title, thumbnail, label }) => (
  <LinkBox
    as="article"
    h="full"
    bg="bg.card"
    borderWidth="2px"
    borderColor="border.ink"
    borderRadius="20px"
    overflow="hidden"
    boxShadow="card"
    transition="transform 0.2s ease, box-shadow 0.2s ease"
    css={{
      '& .thumb img': { transition: 'transform 0.5s ease' },
      '&:hover .thumb img': { transform: 'scale(1.05)' },
      '& .go': { transition: 'transform 0.25s ease' },
      '&:hover .go': { transform: 'translateX(4px)' }
    }}
    _hover={{
      transform: 'translate(-3px, -3px)',
      boxShadow: 'cardHover'
    }}
  >
    <Box
      className="thumb"
      overflow="hidden"
      aspectRatio={16 / 10}
      bg="brand.subtle"
      borderBottomWidth="2px"
      borderColor="border.ink"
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
          <Text
            fontFamily="heading"
            fontStyle="italic"
            fontSize="sm"
            color="brand.fg"
            mb={0.5}
          >
            {label}
          </Text>
        )}
        <LinkOverlay asChild>
          <NextLink href={href} scroll={false}>
            <Text
              fontSize="2xl"
              fontFamily="heading"
              fontWeight="semibold"
              letterSpacing="-0.02em"
              lineHeight="1.15"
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
        borderWidth="2px"
        borderColor="border.ink"
        bg="brand.solid"
        color="brand.contrast"
        flexShrink={0}
      >
        <IoArrowForward />
      </Box>
    </Flex>
  </LinkBox>
)
