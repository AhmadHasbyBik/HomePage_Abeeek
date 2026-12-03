import match from '../public/images/games/memory.png'
import tictactoe from '../public/images/games/tictactoe.png'
import snake from '../public/images/games/snake.png'

export const games = [
  {
    id: 'match',
    title: 'Matching Objects',
    thumbnail: match,
    description: 'remember where each object is hidden and match the pairs'
  },
  {
    id: 'tictactoe',
    title: 'Tic Tac Toe',
    thumbnail: tictactoe,
    description: 'a two-player game played on a 3x3 grid'
  },
  {
    id: 'snake',
    title: 'Snake',
    thumbnail: snake,
    description:
      'the classic snake game, play with WASD, arrow keys or the on-screen pad'
  }
]
