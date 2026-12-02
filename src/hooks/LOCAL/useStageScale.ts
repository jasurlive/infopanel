import { useEffect, useState } from 'react'

// how much a width × height canvas must be scaled to fit the window (letterboxed, never cropped)
export function useStageScale(width: number, height: number) {
  const fit = () => Math.min(window.innerWidth / width, window.innerHeight / height)
  const [scale, setScale] = useState(fit)

  useEffect(() => {
    const onResize = () => setScale(Math.min(window.innerWidth / width, window.innerHeight / height))
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [width, height])

  return scale
}
