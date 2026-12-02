// the five screen versions. each one is a fixed canvas (width × height in px) with its own page
// and css (pages/panels/Panel<path>.tsx, css/panel-<path>.css). Stage scales the whole canvas
// to the real screen, so the layout never reflows: a 1366×768 screen shows the 1920×1080 design.
// the same paths are the `ratio` values the API gets in /ads/?ratio=

export const RATIOS = [
  { path: '16x9', label: '16:9', name: 'Landscape', width: 1920, height: 1080 },
  { path: '9x16', label: '9:16', name: 'Portrait', width: 1080, height: 1920 },
  { path: '4x3', label: '4:3', name: 'Classic', width: 1600, height: 1200 },
  { path: '3x4', label: '3:4', name: 'Classic portrait', width: 1200, height: 1600 },
  { path: '1x1', label: '1:1', name: 'Square', width: 1080, height: 1080 },
] as const

export type Ratio = (typeof RATIOS)[number]['path']

export const ratioInfo = (path: Ratio) => RATIOS.find((r) => r.path === path)!
