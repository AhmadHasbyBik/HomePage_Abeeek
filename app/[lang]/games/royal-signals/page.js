import GamePage, { gameMetadata } from '../../../../components/games/game-page'
import RoyalSignals from '../../../../components/games/royal-signals'

export const generateMetadata = () => gameMetadata('royal-signals')

export default function RoyalSignalsPage() {
  return (
    <GamePage id="royal-signals">
      <RoyalSignals />
    </GamePage>
  )
}
