import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { DEMO, DEMO_STOP_COUNT, demoAds, demoTrain } from '../../lib/demo'
import type { Ratio } from '../../lib/ratios'
import { usePoll } from './usePoll'

// everything one screen needs. the screen's URL says which train and car it is in:
//   /16x9?train=1&car=5     (no train -> the first active train, no car -> car hidden)

// GET /api/trains/<id>/  (or /api/trains/default/)
export type Stop = {
  id: number
  name: string
  arrives: string | null // "09:37"
  departs: string | null
  status: 'passed' | 'current' | 'upcoming'
}

export type Card = { id: number; title: string; text: string; icon: string }

export type Train = {
  id: number
  name: string
  number: string
  stops: Stop[]
  next_stop: string | null
  cards: Card[]
  ticker: string[]
}

// GET /api/ads/?ratio=<ratio>&train=<id>. src is an absolute URL or a path the frontend serves
export type Ad = {
  id: number
  title: string
  kind: 'image' | 'video'
  src: string
  seconds: number
}

const TRAIN_SECONDS = 30 // next stop changes: refresh often
const ADS_SECONDS = 120 // a new ad list starts at the next ad, no need to hurry
const DEMO_STOP_SECONDS = 20 // demo: the train moves to the next stop this often

// no VITE_API_URL -> demo data (lib/demo.ts); DEMO never changes at runtime, so the hook order is stable
export const usePanel = DEMO ? useDemoPanel : useApiPanel

function useApiPanel(ratio: Ratio) {
  const [params] = useSearchParams()
  const trainParam = params.get('train')
  const car = params.get('car')

  const train = usePoll<Train>(trainParam ? `/trains/${trainParam}/` : '/trains/default/', TRAIN_SECONDS)
  // wait for the train id so ads targeted at one train are filtered right
  const trainId = train.data?.id
  const ads = usePoll<Ad[]>(trainId ? `/ads/?ratio=${ratio}&train=${trainId}` : null, ADS_SECONDS)

  return {
    train: train.data,
    ads: ads.data ?? [],
    car: car ? `Vagon ${car}` : null,
    offline: Boolean(train.error),
  }
}

function useDemoPanel(ratio: Ratio) {
  const [params] = useSearchParams()
  const car = params.get('car') ?? '5'
  const [current, setCurrent] = useState(2)

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % DEMO_STOP_COUNT), DEMO_STOP_SECONDS * 1000)
    return () => clearInterval(t)
  }, [])

  return {
    train: demoTrain(current) as Train | null,
    ads: demoAds(ratio),
    car: `Vagon ${car}` as string | null,
    offline: false,
  }
}

export type Panel = ReturnType<typeof useApiPanel>
