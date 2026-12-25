import GamePage, { gameMetadata } from '../../../../components/games/game-page'
import GoblinSmash from '../../../../components/games/goblin-smash'

export const generateMetadata = () => gameMetadata('goblin-smash')

export default function GoblinSmashPage() {
  return (
    <GamePage id="goblin-smash">
      <GoblinSmash />
    </GamePage>
  )
}
