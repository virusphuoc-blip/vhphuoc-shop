import { useEffect, useState } from 'react'

export const ADMIN_ROUTE = '#/quan-tri'

export function useIsAdminRoute(): boolean {
  const get = () => window.location.hash.startsWith(ADMIN_ROUTE)
  const [admin, setAdmin] = useState(get)
  useEffect(() => {
    const on = () => setAdmin(get())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return admin
}
