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
import { IoLogoGithub, IoLogoLinkedin, IoMenu } from 'react-icons/io5'
import {
  GiCastle,
  GiScrollUnfurled,
  GiCrossedSwords,
  GiShop
} from 'react-icons/gi'
import Logo from './logo'
import LangSwitch from './lang-switch'
import { useLang, useT } from './lang'
import MusicButton from './music-button'
import ThemeToggleButton from './theme-toggle-button'
import { localePath, stripLang } from '../lib/i18n'
import { links } from '../lib/site'

const getNavItems = t => [
  { href: '/product', label: t('Web Services', 'Jasa Web'), icon: GiShop },
  { href: '/works', label: t('Projects', 'Proyek'), icon: GiScrollUnfurled },
  { href: '/games', label: t('Games', 'Game'), icon: GiCrossedSwords }
]

const externalItems = [
  { href: links.github, label: 'GitHub', icon: IoLogoGithub },
  { href: links.linkedin, label: 'LinkedIn', icon: IoLogoLinkedin }
]

const Navbar = () => {
  const lang = useLang()
  const t = useT()
  const navItems = getNavItems(t)
  const pathname = stripLang(usePathname() || '/')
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
        borderWidth="2px"
        borderColor="border.ink"
        borderRadius="full"
        boxShadow="card"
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
                py={1.5}
                gap={1.5}
                borderRadius="full"
                borderWidth="2px"
                borderColor={active ? 'border.ink' : 'transparent'}
                fontSize="sm"
                fontWeight="semibold"
                textDecoration="none"
                bg={active ? 'brand.solid' : 'transparent'}
                color={active ? 'brand.contrast' : 'fg.page'}
                _hover={{
                  bg: active ? 'brand.solid' : 'brand.subtle',
                  textDecoration: 'none'
                }}
              >
                <NextLink
                  href={localePath(href, lang)}
                  scroll={false}
                  aria-current={active ? 'page' : undefined}
                >
                  <ItemIcon />
                  {label}
                </NextLink>
              </Link>
            )
          })}
          <Box w="2px" h={5} bg="border.ink" mx={1} opacity={0.3} />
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
          <LangSwitch />
          <MusicButton />
          <ThemeToggleButton />

          <Box display={{ base: 'inline-flex', md: 'none' }}>
            <Menu.Root positioning={{ placement: 'bottom-end', gutter: 12 }}>
              <Menu.Trigger asChild>
                <IconButton
                  variant="ghost"
                  borderRadius="full"
                  aria-label={t('Open menu', 'Buka menu')}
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
                    bg="bg.card"
                    borderWidth="2px"
                    borderColor="border.ink"
                    boxShadow="card"
                  >
                    {[
                      {
                        href: '/',
                        label: t('Home', 'Beranda'),
                        icon: GiCastle
                      },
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
                        <NextLink href={localePath(href, lang)}>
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
