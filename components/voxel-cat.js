'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Box } from '@chakra-ui/react'
import catIcon from '../public/abeeek.png'

const VoxelCat = ({ interactive = true, padTop = 60, padBottom = 110 }) => {
  const ref = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const container = ref.current
    if (!container) return
    let cleanup
    let cancelled = false

    import('../lib/voxel-cat-scene')
      .then(({ mountVoxelCat }) => {
        if (cancelled) return
        cleanup = mountVoxelCat(container, { interactive, padTop, padBottom })
      })
      .catch(err => {
        // No WebGL (old device, disabled GPU…): show the 2D cat instead
        console.warn('3D cat disabled:', err)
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
      aria-label="3D voxel cat wearing a disco-ball helmet"
      role="img"
    >
      {failed && (
        <Box position="absolute" inset={0} display="grid" placeItems="center">
          <Image
            src={catIcon}
            alt=""
            width={180}
            height={180}
            style={{ borderRadius: '9999px' }}
          />
        </Box>
      )}
    </Box>
  )
}

export default VoxelCat
