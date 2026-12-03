import { Text } from '@chakra-ui/react'

// Small mono label shown above titles: "01 / Experience"
const Eyebrow = props => (
  <Text
    fontFamily="mono"
    fontSize="xs"
    letterSpacing="0.08em"
    textTransform="uppercase"
    color="brand.fg"
    {...props}
  />
)

export default Eyebrow
