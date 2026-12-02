# Train Infopanel (React)

Info screens for train cars, in five fixed versions, one per screen ratio. Each screen shows:
- a header: train, car, clock, live speed and temperature
- an ad zone with image and video ads
- the route with the current and next stop
- rotating info cards
- a scrolling ticker at the bottom

There is no backend yet: with `VITE_API_URL` empty the screens run on demo data
(`src/lib/demo.ts`). The train moves one stop every 20 s, speed and temperature are faked,
and each ratio gets demo banners sized to its ad zone. Once the API exists, set `VITE_API_URL`
and the screens poll it instead, keeping the last good data on screen if the network drops.

```
src/
  app/                  main.tsx, App.tsx (routes), env.d.ts
  pages/Home.tsx        screen chooser
  pages/panels/         Panel16x9, Panel9x16, Panel4x3, Panel3x4, Panel1x1  (one page per ratio)
  components/Stage.tsx  the fixed canvas, scaled to the real screen
  shared/               zones: PanelHeader, AdPlayer, RouteLine, NextStop, InfoCards, Ticker
  hooks/GET/            usePanel (train + ads, API or demo), usePoll (poll + offline cache), useSensors (socket.io)
  hooks/LOCAL/          useClock, useRotate, useStageScale
  lib/                  api.ts, demo.ts, ratios.ts (the 5 canvases), icons.ts (card icon names)
  css/                  stage.css (zone looks) + panel-<ratio>.css (each screen's grid)
public/video/           city videos (not in git, copy by hand)
```

## Run

```bash
npm install
cp .env.example .env      # leave VITE_API_URL empty for demo data
npm run dev               # http://localhost:1212
```

## The five screens

Each version is its own page with its own layout, designed in px for one canvas size. `Stage`
scales the whole canvas to fit the display without reflowing anything, so a 1366×768 screen
shows the 1920×1080 design smaller. If the display's ratio doesn't match exactly, the leftover
space is filled with black bars.

| URL | Canvas | Layout | Ad zone (make ads this size) |
| --- | --- | --- | --- |
| `/16x9` | 1920×1080 | ad left, route + info right | 1280×720 |
| `/9x16` | 1080×1920 | ad on top, route line, info | 1016×1016 |
| `/4x3` | 1600×1200 | ad left, next stop + info right, route line | 1000×750 |
| `/3x4` | 1200×1600 | ad on top, route + info side by side | 1136×852 |
| `/1x1` | 1080×1080 | ad on top, info + next stop | 1016×572 |

Each screen opens its URL in kiosk mode, e.g. `http://<host>:1212/16x9?train=1&car=5`.
`train` defaults to the first active train; without `car`, the car is not shown (demo shows car 5).

## API the screens expect

Types are in `src/hooks/GET/usePanel.ts`; `lib/demo.ts` builds the same shapes.

- `GET /trains/<id>/` and `GET /trains/default/` →
  `{ id, name, number, stops: [{ id, name, arrives: "09:37"|null, departs, status: "passed"|"current"|"upcoming" }], next_stop, cards: [{ id, title, text, icon }], ticker: [string] }`
- `GET /ads/?ratio=16x9&train=<id>` → `[{ id, title, kind: "image"|"video", src, seconds }]`
  (`seconds` is how long an image stays; videos play to the end)
- Sensors over socket.io (`VITE_SPEED_URL`, `VITE_TEMPERATURE_URL`): events `speed` / `temperature` with `{ value }`

Card icon names are listed in `src/lib/icons.ts`.

## Add a ratio

1. `src/lib/ratios.ts` (and its ad zone size in `lib/demo.ts`)
2. a page in `src/pages/panels/`, its `css/panel-<ratio>.css`, and a `<Route>` in `App.tsx`
