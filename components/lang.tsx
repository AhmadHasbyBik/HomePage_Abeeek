'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { pick, type Lang } from '../lib/i18n'

const LangContext = createContext<Lang>('en')

export const LangProvider = ({
  lang,
  children
}: {
  lang: Lang
  children: ReactNode
}) => <LangContext value={lang}>{children}</LangContext>

export const useLang = () => useContext(LangContext)
export const useT = () => pick(useLang())
