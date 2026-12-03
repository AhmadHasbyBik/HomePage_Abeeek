import { Box, Heading } from '@chakra-ui/react'
import Eyebrow from './eyebrow'

const SectionTitle = ({ index, eyebrow, children, as = 'h2', ...props }) => (
  <Box mb={5} {...props}>
    {eyebrow && (
      <Eyebrow mb={1}>
        {index ? `${index} / ` : ''}
        {eyebrow}
      </Eyebrow>
    )}
    <Heading
      as={as}
      fontFamily="heading"
      fontWeight="bold"
      fontSize={{ base: '2xl', md: '3xl' }}
      letterSpacing="-0.03em"
      lineHeight="1.15"
    >
      {children}
    </Heading>
  </Box>
)

export default SectionTitle
