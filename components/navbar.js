'use client'

import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Box,
  Flex,
  HStack,
  IconButton,
  Link,
  Menu,
  Portal
} from '@chakra-ui/react'
import {
  IoCodeSlash,
  IoGameController,
  IoHome,
  IoLogoGithub,
  IoLogoLinkedin,
  IoMenu
} from 'react-icons/io5'
import Logo from './logo'
import ThemeToggleButton from './theme-toggle-button'
import { links } from '../lib/site'

const navItems = [
  { href: '/works', label: 'Projects', icon: IoCodeSlash },
  { href: '/games', label: 'Games', icon: IoGameController }
]

const externalItems = [
  { href: links.github, label: 'GitHub', icon: IoLogoGithub },
  { href: links.linkedin, label: 'LinkedIn', icon: IoLogoLinkedin }
]

const Navbar = () => {
  const pathname = usePathname() || '/'
  const isActive = href => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <Box
      as="header"
      position="fixed"
      top={{ base: 3, md: 4 }}
      insetX={0}
      zIndex={20}
      px={3}
    >
      <Flex
        as="nav"
        maxW="4xl"
        mx="auto"
        h={14}
        pl={3}
        pr={2}
        align="center"
        gap={1}
        bg="bg.nav"
        backdropFilter="blur(18px) saturate(180%)"
        borderWidth="1px"
        borderColor="border.card"
        borderRadius="full"
        boxShadow="0 10px 40px -18px rgba(29,23,32,0.45)"
      >
        <Logo />

        <HStack gap={1} ml="auto" display={{ base: 'none', md: 'flex' }}>
          {navItems.map(({ href, label, icon: ItemIcon }) => {
            const active = isActive(href)
            return (
              <Link
                key={href}
                asChild
                px={3.5}
                py={2}
                gap={1.5}
                borderRadius="full"
                fontSize="sm"
                fontWeight="medium"
                textDecoration="none"
                bg={active ? 'brand.solid' : 'transparent'}
                color={active ? 'brand.contrast' : 'fg.page'}
                _hover={{
                  bg: active ? 'brand.solid' : 'brand.subtle',
                  textDecoration: 'none'
                }}
              >
                <NextLink
                  href={href}
                  scroll={false}
                  aria-current={active ? 'page' : undefined}
                >
                  <ItemIcon />
                  {label}
                </NextLink>
              </Link>
            )
          })}
          <Box w="1px" h={5} bg="border.card" mx={1} />
          {externalItems.map(({ href, label, icon: ItemIcon }) => (
            <IconButton
              key={label}
              asChild
              aria-label={label}
              variant="ghost"
              borderRadius="full"
              color="fg.page"
            >
              <a href={href} target="_blank" rel="noopener noreferrer">
                <ItemIcon />
              </a>
            </IconButton>
          ))}
        </HStack>

        <HStack gap={1} ml={{ base: 'auto', md: 1 }}>
          <ThemeToggleButton />

          <Box display={{ base: 'inline-flex', md: 'none' }}>
            <Menu.Root positioning={{ placement: 'bottom-end', gutter: 12 }}>
              <Menu.Trigger asChild>
                <IconButton
                  variant="ghost"
                  borderRadius="full"
                  aria-label="Open menu"
                  color="fg.page"
                >
                  <IoMenu />
                </IconButton>
              </Menu.Trigger>
              <Portal>
                <Menu.Positioner>
                  <Menu.Content
                    minW="200px"
                    borderRadius="2xl"
                    p={2}
                    bg="bg.page"
                    borderWidth="1px"
                    borderColor="border.card"
                  >
                    {[
                      { href: '/', label: 'Home', icon: IoHome },
                      ...navItems
                    ].map(({ href, label, icon: ItemIcon }) => (
                      <Menu.Item
                        key={href}
                        value={href}
                        asChild
                        borderRadius="xl"
                        py={2.5}
                        bg={
                          (href === '/' ? pathname === '/' : isActive(href))
                            ? 'brand.subtle'
                            : undefined
                        }
                      >
                        <NextLink href={href}>
                          <ItemIcon />
                          {label}
                        </NextLink>
                      </Menu.Item>
                    ))}
                    <Menu.Separator />
                    {externalItems.map(({ href, label, icon: ItemIcon }) => (
                      <Menu.Item
                        key={label}
                        value={label}
                        asChild
                        borderRadius="xl"
                        py={2.5}
                      >
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ItemIcon />
                          {label}
                        </a>
                      </Menu.Item>
                    ))}
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
          </Box>
        </HStack>
      </Flex>
    </Box>
  )
}

export default Navbar
