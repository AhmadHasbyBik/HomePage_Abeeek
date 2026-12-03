import { Box, Flex, SimpleGrid, Text } from '@chakra-ui/react'
import Card from './card'

export const SkillChip = ({ name, icon: SkillIcon }) => (
  <Flex
    align="center"
    gap={2}
    px={3}
    py={1.5}
    borderRadius="full"
    borderWidth="1px"
    borderColor="border.card"
    bg="bg.card"
    fontSize="sm"
    whiteSpace="nowrap"
    transition="all 0.2s"
    _hover={{ borderColor: 'brand.border', bg: 'brand.subtle' }}
  >
    <Box as="span" color="brand.fg" display="inline-flex">
      <SkillIcon size={15} />
    </Box>
    {name}
  </Flex>
)

const Skills = ({ groups }) => (
  <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
    {groups.map(group => (
      <Card key={group.title} p={{ base: 4, md: 5 }}>
        <Text
          fontFamily="mono"
          fontSize="xs"
          textTransform="uppercase"
          letterSpacing="0.08em"
          color="fg.soft"
          mb={3}
        >
          {group.title}
        </Text>
        <Flex wrap="wrap" gap={2}>
          {group.skills.map(skill => (
            <SkillChip key={skill.name} {...skill} />
          ))}
        </Flex>
      </Card>
    ))}
  </SimpleGrid>
)

export default Skills
