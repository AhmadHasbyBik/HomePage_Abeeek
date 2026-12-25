import GamePage, { gameMetadata } from '../../../../components/games/game-page'
import Snake from '../../../../components/games/snake'

export const generateMetadata = () => gameMetadata('snake')

export default function SnakePage() {
  return (
    <GamePage id="snake">
      <Snake />
    </GamePage>
  )
}
