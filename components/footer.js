import { Box, Flex, Link, Text } from '@chakra-ui/react'
import { IoLogoGithub, IoLogoLinkedin } from 'react-icons/io5'
import { links } from '../lib/site'

const social = [
  { href: links.github, label: 'GitHub', icon: IoLogoGithub },
  { href: links.linkedin, label: 'LinkedIn', icon: IoLogoLinkedin }
]

const Footer = () => (
  <Box
    as="footer"
    mt={16}
    pt={6}
    borderTopWidth="1px"
    borderColor="border.card"
  >
    <Flex
      direction={{ base: 'column', sm: 'row' }}
      justify="space-between"
      align="center"
      gap={3}
    >
      <Text fontSize="sm" color="fg.soft">
        &copy; {new Date().getFullYear()} Ahmad Hasby Bik
      </Text>
      <Text fontFamily="mono" fontSize="xs" color="fg.soft">
        Built with Next.js · Three.js · lots of 🐱
      </Text>
      <Flex gap={3}>
        {social.map(({ href, label, icon: SocialIcon }) => (
          <Link
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            color="fg.soft"
            _hover={{ color: 'brand.fg' }}
          >
            <SocialIcon size={20} />
          </Link>
        ))}
      </Flex>
    </Flex>
  </Box>
)

export default Footer
