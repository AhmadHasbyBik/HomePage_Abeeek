import { Box } from '@chakra-ui/react'
import { SkillChip } from './skills'

// Endless strip of skills; the second copy makes the loop seamless
const Marquee = ({ items, reverse = false, speed = 50 }) => (
  <Box className="marquee" aria-hidden="true">
    <Box
      className={`marquee-track${reverse ? ' marquee-reverse' : ''}`}
      style={{ animationDuration: `${speed}s` }}
    >
      {[0, 1].map(copy => (
        <Box key={copy} display="flex" gap={2} pr={2}>
          {items.map(item => (
            <SkillChip key={`${copy}-${item.name}`} {...item} />
          ))}
        </Box>
      ))}
    </Box>
  </Box>
)

export default Marquee
