import GamePage, { gameMetadata } from '../../../../components/games/game-page'
import Board from '../../../../components/games/board'

export const generateMetadata = () => gameMetadata('tictactoe')

export default function BoardPage() {
  return (
    <GamePage id="tictactoe">
      <Board />
    </GamePage>
  )
}
