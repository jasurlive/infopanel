import type { CSSProperties } from 'react'

const SECONDS_PER_CHAR = 0.22 // same speed whatever the text length

// scrolling lines at the bottom. the list is doubled so the scroll loops without a gap
export default function Ticker({ lines }: { lines: string[] }) {
  const duration = Math.max(lines.join('').length * SECONDS_PER_CHAR, 10)

  return (
    <div className="zone ticker">
      <div className="ticker-track" style={{ '--duration': `${duration}s` } as CSSProperties}>
        {[...lines, ...lines].map((text, i) => (
          <span key={i} className="ticker-item">{text}</span>
        ))}
      </div>
    </div>
  )
}
