'use client'

import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import { Flex } from '@chakra-ui/react'
import { LANGS, LANG_COOKIE, localePath, stripLang } from '../lib/i18n'
import { useLang } from './lang'

const NAMES = { id: 'Bahasa Indonesia', en: 'English' }

const remember = lang => {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`
}

// ID | EN: opens the same page in the other language.
// Small screens only show the language to switch to.
const LangSwitch = () => {
  const lang = useLang()
  const path = stripLang(usePathname() || '/')

  return (
    <Flex
      role="group"
      aria-label={lang === 'id' ? 'Bahasa' : 'Language'}
      h={8}
      gap={0.5}
      flexShrink={0}
    >
      {LANGS.map(l => {
        const active = l === lang
        return (
          <Flex
            key={l}
            asChild
            display={{ base: active ? 'none' : 'flex', md: 'flex' }}
            align="center"
            justify="center"
            minW={8}
            px={1.5}
            borderRadius="full"
            fontSize="xs"
            fontWeight="bold"
            bg={active ? 'brand.subtle' : 'transparent'}
            color={active ? 'brand.fg' : 'fg.soft'}
            _hover={{ bg: 'brand.subtle', color: 'brand.fg' }}
          >
            <NextLink
              href={localePath(path, l)}
              hrefLang={l}
              lang={l}
              scroll={false}
              title={NAMES[l]}
              aria-label={NAMES[l]}
              aria-current={active ? 'true' : undefined}
              onClick={() => remember(l)}
            >
              {l.toUpperCase()}
            </NextLink>
          </Flex>
        )
      })}
    </Flex>
  )
}

export default LangSwitch
