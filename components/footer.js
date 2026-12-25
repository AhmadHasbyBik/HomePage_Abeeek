import { Box, Flex, Link, Text } from '@chakra-ui/react'
import { IoLogoGithub, IoLogoLinkedin } from 'react-icons/io5'
import { getT } from '../lib/lang'
import { links } from '../lib/site'

const social = [
  { href: links.github, label: 'GitHub', icon: IoLogoGithub },
  { href: links.linkedin, label: 'LinkedIn', icon: IoLogoLinkedin }
]

const Footer = async () => {
  const t = await getT()
  return (
    <Box
      as="footer"
      mt={20}
      pt={6}
      borderTopWidth="2px"
      borderTopStyle="dashed"
      borderColor="border.ink"
    >
      <Flex
        direction={{ base: 'column', sm: 'row' }}
        justify="space-between"
        align="center"
        gap={3}
        textAlign="center"
      >
        <Text fontSize="sm" color="fg.soft">
          &copy; {new Date().getFullYear()} Ahmad Hasby Bik
        </Text>
        <Text
          fontFamily="heading"
          fontStyle="italic"
          fontSize="md"
          color="fg.soft"
        >
          {t(
            'Forged with Next.js & Three.js in Gresik ⚔︎',
            'Ditempa dengan Next.js & Three.js di Gresik ⚔︎'
          )}
        </Text>
        <Flex gap={2}>
          {social.map(({ href, label, icon: SocialIcon }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              display="grid"
              placeItems="center"
              boxSize={9}
              borderRadius="full"
              borderWidth="2px"
              borderColor="border.ink"
              color="fg.page"
              transition="background 0.2s"
              _hover={{ bg: 'brand.solid', color: 'brand.contrast' }}
            >
              <SocialIcon size={18} />
            </Link>
          ))}
        </Flex>
      </Flex>
    </Box>
  )
}

export default Footer
