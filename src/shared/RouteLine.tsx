import type { Stop } from '../hooks/GET/usePanel'

// the train's stops: passed (dim), current (accent), upcoming. a fixed layout has room for
// `max` stops, so long routes show a window that starts one stop before the current one
export default function RouteLine({ stops, max, direction }: { stops: Stop[]; max: number; direction: 'row' | 'column' }) {
  const current = Math.max(stops.findIndex((s) => s.status === 'current'), 0)
  const start = Math.min(Math.max(current - 1, 0), Math.max(stops.length - max, 0))
  const shown = stops.slice(start, start + max)

  return (
    <section className={`zone route route-${direction}`}>
      <ol className="route-list">
        {shown.map((stop) => (
          <li key={stop.id} className={`route-stop route-${stop.status}`}>
            <span className="route-dot" />
            <span className="route-name">{stop.name}</span>
            <span className="route-time">{stop.arrives ?? stop.departs ?? ''}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
