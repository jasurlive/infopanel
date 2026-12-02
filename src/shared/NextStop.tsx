import { FaMapMarkerAlt } from 'react-icons/fa'
import type { Train } from '../hooks/GET/usePanel'

// big "next stop" card. on the last stop it says the train has arrived
export default function NextStop({ train }: { train: Train | null }) {
  const next = train?.stops.find((s) => s.status === 'upcoming')

  return (
    <section className="zone next">
      <FaMapMarkerAlt className="next-icon" />
      <div className="next-body">
        <p className="next-label">{next ? 'Keyingi bekat' : 'Manzil'}</p>
        <p className="next-name">{next?.name ?? train?.stops.at(-1)?.name ?? '—'}</p>
        {next?.arrives && <p className="next-time">{next.arrives}</p>}
      </div>
    </section>
  )
}
