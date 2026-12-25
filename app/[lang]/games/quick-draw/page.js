import GamePage, { gameMetadata } from '../../../../components/games/game-page'
import QuickDraw from '../../../../components/games/quick-draw'

export const generateMetadata = () => gameMetadata('quick-draw')

export default function QuickDrawPage() {
  return (
    <GamePage id="quick-draw">
      <QuickDraw />
    </GamePage>
  )
}
