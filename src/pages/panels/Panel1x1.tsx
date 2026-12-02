import '../../css/panel-1x1.css'
import Stage from '../../components/Stage'
import { usePanel } from '../../hooks/GET/usePanel'
import PanelHeader from '../../shared/PanelHeader'
import MediaPlayer from '../../shared/MediaPlayer'
import NextStop from '../../shared/NextStop'
import InfoCards from '../../shared/InfoCards'
import Ticker from '../../shared/Ticker'

// 1:1 square, 1080 × 1080: 16:9 ad on top, info card + next stop under it (no room for the route)
export default function Panel1x1() {
  const panel = usePanel('1x1')
  const { train } = panel

  return (
    <Stage ratio="1x1">
      <PanelHeader panel={panel} />
      <MediaPlayer ads={panel.ads} />
      <InfoCards cards={train?.cards ?? []} offline={panel.offline} />
      <NextStop train={train} />
      <Ticker lines={train?.ticker ?? []} />
    </Stage>
  )
}
