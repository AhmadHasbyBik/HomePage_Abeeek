import { Text } from '@chakra-ui/react'

// Small italic serif label shown above titles: "Chapter I · The Chronicle"
const Eyebrow = props => (
  <Text
    fontFamily="heading"
    fontStyle="italic"
    fontSize="md"
    fontWeight="medium"
    color="brand.fg"
    css={{ fontVariationSettings: "'SOFT' 100, 'WONK' 1" }}
    {...props}
  />
)

export default Eyebrow
