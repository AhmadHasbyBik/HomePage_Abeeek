'use client'

import { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import createCache from '@emotion/cache'
import { CacheProvider } from '@emotion/react'

const createRegistry = () => {
  const cache = createCache({ key: 'css' })
  cache.compat = true

  const prevInsert = cache.insert
  let inserted = []
  cache.insert = (...args) => {
    const serialized = args[1]
    if (cache.inserted[serialized.name] === undefined) {
      inserted.push(serialized.name)
    }
    return prevInsert(...args)
  }

  const flush = () => {
    const names = inserted
    inserted = []
    return names
  }

  return { cache, flush }
}

// The server needs a fresh registry per request. The browser keeps one for the
// whole visit: switching language remounts the root layout, and a second cache
// would insert Chakra's @layer rules in the wrong order, letting the CSS reset
// win over the component styles.
let browserRegistry
const getRegistry = () => {
  if (typeof window === 'undefined') return createRegistry()
  browserRegistry ??= createRegistry()
  return browserRegistry
}

// Collects the Emotion styles generated while rendering on the server and
// writes them into <head>, so the server HTML matches what the client renders.
export default function EmotionRegistry({ children }) {
  const [registry] = useState(getRegistry)

  useServerInsertedHTML(() => {
    const names = registry.flush()
    if (names.length === 0) return null

    const styles = names
      .map(name => registry.cache.inserted[name])
      .filter(rules => typeof rules === 'string')
      .join('')

    return (
      <style
        key={names.join(' ')}
        data-emotion={`${registry.cache.key} ${names.join(' ')}`}
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    )
  })

  return <CacheProvider value={registry.cache}>{children}</CacheProvider>
}
