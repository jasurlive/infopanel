import { Children, type CSSProperties, type ReactNode } from 'react'
import '../css/stage.css'
import { ratioInfo, type Ratio } from '../lib/ratios'
import { useStageScale } from '../hooks/LOCAL/useStageScale'
import ErrorBoundary from './ErrorBoundary'

// a fixed width × height canvas (lib/ratios.ts), scaled as one picture to fit the screen.
// everything inside is laid out in plain px for that one size: nothing reflows or wraps
// differently on another screen, it only gets bigger or smaller.
// each zone (child) has its own error boundary: a broken zone leaves its grid area empty
// and retries by itself, the rest of the screen keeps running
export default function Stage({ ratio, children }: { ratio: Ratio; children: ReactNode }) {
  const { width, height } = ratioInfo(ratio)
  const scale = useStageScale(width, height)

  return (
    <div className="stage-backdrop">
      <div className={`stage panel-${ratio}`} style={{ width, height, '--scale': scale } as CSSProperties}>
        {Children.map(children, (zone) => (
          <ErrorBoundary fallback={null} reload={false}>
            {zone}
          </ErrorBoundary>
        ))}
      </div>
    </div>
  )
}
