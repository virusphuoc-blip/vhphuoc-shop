import { useEffect, useState } from 'react'

export const ADMIN_ROUTE = '#/quan-tri'
export const MAP_ROUTE = '#/so-do'

export type Route = 'home' | 'admin' | 'map'

function current(): Route {
  const h = window.location.hash
  if (h.startsWith(ADMIN_ROUTE)) return 'admin'
  if (h.startsWith(MAP_ROUTE)) return 'map'
  return 'home'
}

export function useRoute(): Route {
  const [route, setRoute] = useState(current)
  useEffect(() => {
    const on = () => setRoute(current())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
