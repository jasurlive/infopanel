import '../../css/panel-9x16.css'
import Stage from '../../components/Stage'
import { usePanel } from '../../hooks/GET/usePanel'
import PanelHeader from '../../shared/PanelHeader'
import MediaPlayer from '../../shared/MediaPlayer'
import RouteLine from '../../shared/RouteLine'
import InfoCards from '../../shared/InfoCards'
import Ticker from '../../shared/Ticker'

// 9:16 portrait, 1080 × 1920: square ad on top, route line, info card, ticker
export default function Panel9x16() {
  const panel = usePanel('9x16')
  const { train } = panel

  return (
    <Stage ratio="9x16">
      <PanelHeader panel={panel} />
      <MediaPlayer ads={panel.ads} />
      <RouteLine stops={train?.stops ?? []} max={5} direction="row" />
      <InfoCards cards={train?.cards ?? []} offline={panel.offline} />
      <Ticker lines={train?.ticker ?? []} />
    </Stage>
  )
}
