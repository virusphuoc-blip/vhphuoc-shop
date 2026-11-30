import { useEffect, useState } from 'react'
import type { User } from 'firebase/auth'
import { isFirebaseConfigured, onAdminState } from './firebase'

/** undefined while Firebase Auth is still resolving the session. */
export function useAdminUser(): User | null | undefined {
  const [user, setUser] = useState<User | null | undefined>(undefined)
  useEffect(() => {
    if (!isFirebaseConfigured) return
    let unsub: (() => void) | undefined
    let alive = true
    onAdminState((u) => setUser(u)).then((fn) => {
      if (alive) unsub = fn
      else fn()
    })
    return () => {
      alive = false
      unsub?.()
    }
  }, [])
  return user
}

export function useNoIndex(title: string) {
  useEffect(() => {
    const prevTitle = document.title
    document.title = title
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'
    document.head.appendChild(robots)
    return () => {
      document.title = prevTitle
      robots.remove()
    }
  }, [title])
}
