'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Box } from '@chakra-ui/react'
import { useT } from './lang'
import catIcon from '../public/knight-cat-icon.png'

const KnightScene = ({ interactive = true, padTop = 24, padBottom = 24 }) => {
  const t = useT()
  const ref = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const container = ref.current
    if (!container) return
    let cleanup
    let cancelled = false

    import('../lib/knight-cat-scene')
      .then(({ mountKnightCat }) => {
        if (cancelled) return
        cleanup = mountKnightCat(container, { interactive, padTop, padBottom })
      })
      .catch(err => {
        // No WebGL (old device, disabled GPU…): show the picture instead
        console.warn('3D scene disabled:', err)
        if (!cancelled) setFailed(true)
      })

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [interactive, padTop, padBottom])

  return (
    <Box
      ref={ref}
      position="absolute"
      inset={0}
      cursor={interactive ? 'grab' : undefined}
      _active={interactive ? { cursor: 'grabbing' } : undefined}
      aria-label={t(
        '3D tuxedo cat with a crown and a sword, guarding a floating island while a red dragon circles overhead',
        'Kucing tuxedo 3D bermahkota dan berpedang, menjaga pulau terapung sementara naga merah berputar di atasnya'
      )}
      role="img"
    >
      {failed && (
        <Box position="absolute" inset={0} display="grid" placeItems="center">
          <Box
            boxSize="180px"
            borderRadius="full"
            overflow="hidden"
            borderWidth="2px"
            borderColor="border.ink"
          >
            <Image
              src={catIcon}
              alt=""
              width={180}
              height={180}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>
        </Box>
      )}
    </Box>
  )
}

export default KnightScene
