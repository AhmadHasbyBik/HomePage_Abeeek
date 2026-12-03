import match from '../public/images/games/memory.png'
import tictactoe from '../public/images/games/tictactoe.png'
import snake from '../public/images/games/snake.png'
import goblinSmash from '../public/images/games/goblin-smash.png'
import royalSignals from '../public/images/games/royal-signals.png'
import dragonHunt from '../public/images/games/dragon-hunt.png'
import quickDraw from '../public/images/games/quick-draw.png'
import lanternLights from '../public/images/games/lantern-lights.png'

export const games = [
  {
    id: 'goblin-smash',
    title: 'Goblin Smash',
    thumbnail: goblinSmash,
    description:
      'bonk the goblins that pop out of their burrows, spare the king'
  },
  {
    id: 'dragon-hunt',
    title: 'Dragon Hunt',
    thumbnail: dragonHunt,
    description: 'clear the meadow without waking any of the hidden dragons'
  },
  {
    id: 'royal-signals',
    title: 'Royal Signals',
    thumbnail: royalSignals,
    description: 'watch the castle signals, then repeat the growing sequence'
  },
  {
    id: 'quick-draw',
    title: 'Quick Draw',
    thumbnail: quickDraw,
    description:
      'test your reflexes: draw your sword the moment the dragon appears'
  },
  {
    id: 'lantern-lights',
    title: 'Lantern Lights',
    thumbnail: lanternLights,
    description: 'a little puzzle: light every lantern in the castle courtyard'
  },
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
