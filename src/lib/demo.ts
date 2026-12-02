// demo data, used while VITE_API_URL is empty (no backend yet). the shapes match what the API
// will send (hooks/GET/usePanel.ts types), so switching to the real API is just setting the URL
import type { Ad, Stop, Train } from '../hooks/GET/usePanel'
import type { Ratio } from './ratios'

export const DEMO = !import.meta.env.VITE_API_URL

const STOPS: [string, string | null, string | null][] = [
  ['Toshkent', null, '07:28'],
  ['Guliston', '08:22', '08:24'],
  ['Jizzax', '09:00', '09:02'],
  ['Samarqand', '09:37', '09:45'],
  ['Navoiy', '10:39', '10:41'],
  ['Buxoro', '11:28', null],
]

const CARDS = [
  { title: 'Poyezd xizmatlari', text: 'Issiq ovqat va ichimliklar vagon-restoranda mavjud', icon: 'food' },
  { title: 'Buyumlaringizni unutmang', text: 'Poyezdni tark etayotganingizda buyumlaringizni unutmang!', icon: 'luggage' },
  { title: 'Quvvat manbalari', text: 'Barcha o‘rindiqlarda USB va elektr rozetkalar bor', icon: 'power' },
  { title: 'WiFi ulanish', text: '"TrainWiFi_Free" tarmog‘iga parolsiz ulaning', icon: 'wifi' },
  { title: 'Ona-bola xonasi', text: 'Ona-bola xonasidan foydalanishingiz mumkin', icon: 'baby' },
  { title: 'Chekish taqiqlanadi', text: 'Poyezdda, jumladan tamburda chekish taqiqlanadi', icon: 'no_smoking' },
].map((card, i) => ({ id: i + 1, ...card }))

const TICKER = ['Poyezdda WiFi mavjud', 'Restoran 22:00 gacha ochiq', 'Tinch zonalar 3–6 vagonlarda']

// the train is at stop `current` (0-based); the demo moves it along the route over time
export function demoTrain(current: number): Train {
  const stops: Stop[] = STOPS.map(([name, arrives, departs], i) => ({
    id: i + 1,
    name,
    arrives,
    departs,
    status: i < current ? 'passed' : i === current ? 'current' : 'upcoming',
  }))
  const next = STOPS[current + 1]?.[0] ?? null
  return {
    id: 1,
    name: 'Afrosiyob',
    number: '765',
    stops,
    next_stop: next,
    cards: CARDS,
    ticker: [...(next ? [`Keyingi bekat: ${next}`] : []), ...TICKER],
  }
}

export const DEMO_STOP_COUNT = STOPS.length

// ad zone size on each screen (css/panel-*.css), so the demo banners fit exactly
const AD_SIZES: Record<Ratio, [number, number]> = {
  '16x9': [1280, 720],
  '9x16': [1016, 1016],
  '4x3': [1000, 750],
  '3x4': [1136, 852],
  '1x1': [1016, 572],
}

const BANNERS = [
  { title: 'SIZNING REKLAMANGIZ', from: '#1c3967', to: '#4f8cff' },
  { title: 'SAMARQANDGA XUSH KELIBSIZ', from: '#5b2a86', to: '#d16ba5' },
  { title: 'VAGON-RESTORAN', from: '#0f5132', to: '#2fbf71' },
]

function banner(w: number, h: number, title: string, sub: string, from: string, to: string) {
  const s = Math.min(w, h)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <circle cx="${w * 0.85}" cy="${h * 0.2}" r="${s * 0.35}" fill="#fff" fill-opacity="0.08"/>
  <circle cx="${w * 0.1}" cy="${h * 0.9}" r="${s * 0.25}" fill="#fff" fill-opacity="0.06"/>
  <g font-family="Arial, sans-serif" font-weight="700" fill="#fff" text-anchor="middle">
    <text x="${w / 2}" y="${h / 2 - s * 0.04}" font-size="${(s * 0.07).toFixed(0)}">${title}</text>
    <text x="${w / 2}" y="${h / 2 + s * 0.08}" font-size="${(s * 0.045).toFixed(0)}" fill-opacity="0.8">${sub}</text>
  </g>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export function demoAds(ratio: Ratio): Ad[] {
  const [w, h] = AD_SIZES[ratio]
  return BANNERS.map((b, i) => ({
    id: i + 1,
    title: b.title,
    kind: 'image' as const,
    src: banner(w, h, b.title, `Demo · ${ratio.replace('x', ':')} · ${w}×${h}`, b.from, b.to),
    seconds: 8,
  }))
}
