'use client'

import dynamic from 'next/dynamic'
import { Box } from '@chakra-ui/react'

// Three.js only runs in the browser; show a small spinner meanwhile
const LazyKnightScene = dynamic(() => import('./knight-scene'), {
  ssr: false,
  loading: () => (
    <Box
      position="absolute"
      inset={0}
      display="grid"
      placeItems="center"
      color="fg.page"
    >
      <Box className="scene-loader" />
    </Box>
  )
})

export default LazyKnightScene
