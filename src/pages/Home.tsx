import { Link, useLocation } from 'react-router'
import '../css/home.css'
import { RATIOS } from '../lib/ratios'

// pick a screen version. each screen in the train opens its own URL directly, e.g.
//   http://<host>/16x9?train=1&car=5
// the query string here is passed on, so /?train=2 links to /16x9?train=2 and so on
export default function Home() {
  const { search } = useLocation()

  return (
    <div className="page-container home">
      <h1 className="page-title">Infopanel</h1>
      <p className="page-text">Ekran turini tanlang · Choose the screen</p>

      <ul className="home-list">
        {RATIOS.map((r) => (
          <li key={r.path}>
            <Link to={`/${r.path}${search}`} className="home-card">
              <span
                className={`home-shape ${r.height > r.width ? 'home-shape-tall' : ''}`}
                style={{ aspectRatio: `${r.width} / ${r.height}` }}
              >
                {r.label}
              </span>
              <span className="home-name">{r.name}</span>
              <span className="home-size">
                /{r.path} · {r.width}×{r.height}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="page-text home-hint">
        <code>?train=1</code> poyezd · <code>?car=5</code> vagon
      </p>
    </div>
  )
}
