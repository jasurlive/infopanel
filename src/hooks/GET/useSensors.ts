import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import { DEMO } from '../../lib/demo'

// live speed + temperature over socket.io. URLs come from .env; an empty URL means "no sensor"
// usage: const { speed, temperature } = useSensors()   -> null until the first value arrives
function useSocketValue(url: string | undefined, event: string) {
  const [value, setValue] = useState<number | null>(null)

  useEffect(() => {
    if (!url) return
    const socket = io(url)
    socket.on(event, (data: { value: number }) => {
      const n = Number(data.value)
      if (!Number.isNaN(n)) setValue(n)
    })
    socket.on('connect_error', (err) => console.error(`[${event}]`, err.message))
    return () => {
      socket.disconnect()
    }
  }, [url, event])

  return value
}

// demo (no VITE_API_URL and no sensor URL): a value that drifts around `base`
function useFakeValue(base: number, spread: number, enabled: boolean) {
  const [value, setValue] = useState<number | null>(enabled ? base : null)

  useEffect(() => {
    if (!enabled) return
    const t = setInterval(() => setValue(base + (Math.random() * 2 - 1) * spread), 2000)
    return () => clearInterval(t)
  }, [base, spread, enabled])

  return value
}

export function useSensors() {
  const speedUrl = import.meta.env.VITE_SPEED_URL
  const tempUrl = import.meta.env.VITE_TEMPERATURE_URL
  const speed = useSocketValue(speedUrl, 'speed')
  const temperature = useSocketValue(tempUrl, 'temperature')
  const fakeSpeed = useFakeValue(180, 25, DEMO && !speedUrl)
  const fakeTemp = useFakeValue(22, 1, DEMO && !tempUrl)
  return { speed: speed ?? fakeSpeed, temperature: temperature ?? fakeTemp }
}
