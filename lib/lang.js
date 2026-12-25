import { lang } from 'next/root-params'
import { notFound } from 'next/navigation'
import { isLang, pick } from './i18n'

// Language of the current page, for Server Components.
// Client Components use useLang() / useT() from components/lang.tsx
export const getLang = async () => {
  const value = await lang()
  if (!isLang(value)) notFound()
  return value
}

export const getT = async () => pick(await getLang())
