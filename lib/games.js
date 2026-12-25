import { pick } from './i18n'
import match from '../public/images/games/memory.png'
import tictactoe from '../public/images/games/tictactoe.png'
import snake from '../public/images/games/snake.png'
import goblinSmash from '../public/images/games/goblin-smash.png'
import royalSignals from '../public/images/games/royal-signals.png'
import dragonHunt from '../public/images/games/dragon-hunt.png'
import quickDraw from '../public/images/games/quick-draw.png'
import lanternLights from '../public/images/games/lantern-lights.png'

const list = t => [
  {
    id: 'goblin-smash',
    title: 'Goblin Smash',
    thumbnail: goblinSmash,
    description: t(
      'bonk the goblins that pop out of their burrows, spare the king',
      'pukul goblin yang muncul dari liangnya, jangan kenai sang raja'
    )
  },
  {
    id: 'dragon-hunt',
    title: 'Dragon Hunt',
    thumbnail: dragonHunt,
    description: t(
      'clear the meadow without waking any of the hidden dragons',
      'bersihkan padang rumput tanpa membangunkan naga yang bersembunyi'
    )
  },
  {
    id: 'royal-signals',
    title: 'Royal Signals',
    thumbnail: royalSignals,
    description: t(
      'watch the castle signals, then repeat the growing sequence',
      'perhatikan sinyal kastel, lalu ulangi urutannya yang makin panjang'
    )
  },
  {
    id: 'quick-draw',
    title: 'Quick Draw',
    thumbnail: quickDraw,
    description: t(
      'test your reflexes: draw your sword the moment the dragon appears',
      'uji refleks Anda: cabut pedang begitu naga muncul'
    )
  },
  {
    id: 'lantern-lights',
    title: 'Lantern Lights',
    thumbnail: lanternLights,
    description: t(
      'a little puzzle: light every lantern in the castle courtyard',
      'teka-teki kecil: nyalakan semua lentera di halaman kastel'
    )
  },
  {
    id: 'match',
    title: t('Matching Objects', 'Cocokkan Gambar'),
    thumbnail: match,
    description: t(
      'remember where each object is hidden and match the pairs',
      'ingat letak tiap gambar dan temukan pasangannya'
    )
  },
  {
    id: 'tictactoe',
    title: 'Tic Tac Toe',
    thumbnail: tictactoe,
    description: t(
      'a two-player game played on a 3x3 grid',
      'game dua pemain di papan 3x3'
    )
  },
  {
    id: 'snake',
    title: t('Snake', 'Ular'),
    thumbnail: snake,
    description: t(
      'the classic snake game, play with WASD, arrow keys or the on-screen pad',
      'game ular klasik, mainkan dengan WASD, tombol panah, atau pad di layar'
    )
  }
]

export const getGames = lang => list(pick(lang))
