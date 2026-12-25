import GamePage, { gameMetadata } from '../../../../components/games/game-page'
import LanternLights from '../../../../components/games/lantern-lights'

export const generateMetadata = () => gameMetadata('lantern-lights')

export default function LanternLightsPage() {
  return (
    <GamePage id="lantern-lights">
      <LanternLights />
    </GamePage>
  )
}
