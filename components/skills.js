import { Box, Flex, Text } from '@chakra-ui/react'
import Card from './card'

export const SkillChip = ({ name, icon: SkillIcon }) => (
  <Flex
    align="center"
    gap={2}
    px={3}
    py={1.5}
    borderRadius="full"
    borderWidth="1.5px"
    borderColor="border.ink"
    bg="bg.card"
    fontSize="sm"
    fontWeight="medium"
    whiteSpace="nowrap"
    transition="transform 0.15s, box-shadow 0.15s, background 0.15s"
    _hover={{
      bg: 'brand.solid',
      color: 'brand.contrast',
      transform: 'translate(-1px, -1px)',
      boxShadow: 'chip'
    }}
  >
    <Box as="span" display="inline-flex" color="inherit">
      <SkillIcon size={15} />
    </Box>
    {name}
  </Flex>
)

// The armoury: one rack per skill group, laid out as a masonry of cards
const Skills = ({ groups }) => (
  <Box columns={{ base: 1, md: 2 }} gap={5}>
    {groups.map(({ title, icon: GroupIcon, skills }) => (
      <Card
        key={title}
        p={{ base: 4, md: 5 }}
        mb={5}
        display="inline-block"
        w="full"
        css={{ breakInside: 'avoid' }}
      >
        <Flex align="center" gap={2.5} mb={3.5}>
          {GroupIcon && (
            <Box
              display="grid"
              placeItems="center"
              boxSize={8}
              borderRadius="10px"
              borderWidth="1.5px"
              borderColor="border.ink"
              bg="brand.subtle"
              color="brand.fg"
              flexShrink={0}
            >
              <GroupIcon size={18} />
            </Box>
          )}
          <Text
            fontFamily="heading"
            fontWeight="semibold"
            fontSize="lg"
            letterSpacing="-0.01em"
          >
            {title}
          </Text>
          <Text ml="auto" fontSize="xs" color="fg.soft" fontWeight="semibold">
            {skills.length}
          </Text>
        </Flex>
        <Flex wrap="wrap" gap={2}>
          {skills.map(skill => (
            <SkillChip key={skill.name} {...skill} />
          ))}
        </Flex>
      </Card>
    ))}
  </Box>
)

export default Skills
