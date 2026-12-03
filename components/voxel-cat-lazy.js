'use client'

import dynamic from 'next/dynamic'
import { Box } from '@chakra-ui/react'

// Three.js only runs in the browser; show a soft placeholder meanwhile
const LazyVoxelCat = dynamic(() => import('./voxel-cat'), {
  ssr: false,
  loading: () => (
    <Box position="absolute" inset={0} display="grid" placeItems="center">
      <Box className="cat-loader" />
    </Box>
  )
})

export default LazyVoxelCat
