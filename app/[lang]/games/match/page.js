import GamePage, { gameMetadata } from '../../../../components/games/game-page'
import Matching from '../../../../components/games/matching'

export const generateMetadata = () => gameMetadata('match')

export default function MatchingPage() {
  return (
    <GamePage id="match">
      <Matching />
    </GamePage>
  )
}
