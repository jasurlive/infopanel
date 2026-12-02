import type { IconType } from 'react-icons'
import { FaClock, FaTachometerAlt, FaThermometerHalf, FaTrain } from 'react-icons/fa'
import { TbTrainFilled } from 'react-icons/tb'
import type { Panel } from '../hooks/GET/usePanel'
import { useClock } from '../hooks/LOCAL/useClock'
import { useSensors } from '../hooks/GET/useSensors'

// train, car, clock and live sensors. items without a value (no car in the URL,
// no sensor in .env) are left out; the page css decides how the rest is arranged
export default function PanelHeader({ panel }: { panel: Panel }) {
  const time = useClock()
  const { speed, temperature } = useSensors()
  const { train, car } = panel

  const items: { key: string; icon: IconType; value: string | null }[] = [
    { key: 'train', icon: FaTrain, value: train ? `${train.name} ${train.number}` : null },
    { key: 'car', icon: TbTrainFilled, value: car },
    { key: 'clock', icon: FaClock, value: time },
    { key: 'speed', icon: FaTachometerAlt, value: speed === null ? null : `${Math.round(speed)} km/soat` },
    { key: 'temp', icon: FaThermometerHalf, value: temperature === null ? null : `${Math.round(temperature)}°C` },
  ]

  return (
    <header className="zone header">
      {items
        .filter((item) => item.value !== null)
        .map(({ key, icon: Icon, value }) => (
          <div key={key} className={`header-item header-${key}`}>
            <Icon className="header-icon" />
            <span className="header-value">{value}</span>
          </div>
        ))}
      {panel.offline && <span className="header-offline" title="Server bilan aloqa yo‘q" />}
    </header>
  )
}
