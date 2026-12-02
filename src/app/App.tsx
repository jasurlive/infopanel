import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import '../css/reset.css'
import '../css/theme.css'
import '../css/page.css'
import ErrorBoundary from '../components/ErrorBoundary'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'

// panels load on demand: if one fails to load (blocked file, bad deploy, crash), only that
// route shows an error. Home and the other panels keep working
const Panel16x9 = lazy(() => import('../pages/panels/Panel16x9'))
const Panel9x16 = lazy(() => import('../pages/panels/Panel9x16'))
const Panel4x3 = lazy(() => import('../pages/panels/Panel4x3'))
const Panel3x4 = lazy(() => import('../pages/panels/Panel3x4'))
const Panel1x1 = lazy(() => import('../pages/panels/Panel1x1'))

// one page per screen ratio (lib/ratios.ts). a screen opens its URL: /16x9?train=1&car=5
// add a ratio: add it to lib/ratios.ts (+ lib/demo.ts AD_SIZES), a page in pages/panels/,
// its css in css/panel-<ratio>.css, and a lazy import + <Route> here
//
// naming: ad blockers block files and hide elements with "ad" in the name (AdPlayer.tsx,
// class="ad"), which used to blank the whole app. keep file names and css classes ad-free
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

function AppRoutes() {
  const { pathname } = useLocation()

  return (
    // keyed by path: going to another page clears an error from the previous one
    <ErrorBoundary key={pathname}>
      <Suspense fallback={null}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="16x9" element={<Panel16x9 />} />
          <Route path="9x16" element={<Panel9x16 />} />
          <Route path="4x3" element={<Panel4x3 />} />
          <Route path="3x4" element={<Panel3x4 />} />
          <Route path="1x1" element={<Panel1x1 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
