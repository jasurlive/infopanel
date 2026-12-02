import { useEffect, useState } from 'react'
import { api } from '../../lib/api'

// GET `path` now and every `seconds`. made for kiosk screens:
// - a failed request keeps the last good data on screen (the server may restart, WiFi may drop)
// - the last good data is saved in localStorage, so a rebooted screen shows it before the server answers
// returns { data, error }; error is the last failure, cleared by the next success
export function usePoll<T>(path: string | null, seconds: number) {
  const [state, setState] = useState<{ path: string | null; data: T | null; error: string | null }>(() => ({
    path,
    data: path ? readCache<T>(path) : null,
    error: null,
  }))

  // path changed (another train): start from that path's cache, not the old data
  if (state.path !== path) {
    setState({ path, data: path ? readCache<T>(path) : null, error: null })
  }

  useEffect(() => {
    if (!path) return
    const controller = new AbortController()

    const load = () =>
      api
        .get<T>(path, { signal: controller.signal })
        .then((data) => {
          writeCache(path, data)
          setState({ path, data, error: null })
        })
        .catch((err: Error) => {
          if (err.name === 'AbortError') return
          console.error(`[poll ${path}]`, err.message)
          setState((s) => ({ ...s, error: err.message }))
        })

    load()
    const t = setInterval(load, seconds * 1000)
    return () => {
      clearInterval(t)
      controller.abort()
    }
  }, [path, seconds])

  return { data: state.data, error: state.error }
}

const cacheKey = (path: string) => `poll:${path}`

// storage full or blocked (private mode, kiosk policy): the screen just works without the cache
function writeCache(path: string, data: unknown) {
  try {
    localStorage.setItem(cacheKey(path), JSON.stringify(data))
  } catch {
    // no cache, no problem
  }
}

function readCache<T>(path: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(cacheKey(path)) ?? 'null') as T | null
  } catch {
    return null
  }
}
