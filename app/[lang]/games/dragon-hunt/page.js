import GamePage, { gameMetadata } from '../../../../components/games/game-page'
import DragonHunt from '../../../../components/games/dragon-hunt'

export const generateMetadata = () => gameMetadata('dragon-hunt')

export default function DragonHuntPage() {
  return (
    <GamePage id="dragon-hunt">
      <DragonHunt />
    </GamePage>
  )
}
