import { useEffect, useState } from 'react'
import { DEFAULT_CONTENT, normalizeContent, type SiteContent } from './content'

const CACHE_KEY = 'vhp-content-v2'

function readCache(): SiteContent {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    return raw ? normalizeContent(JSON.parse(raw)) : DEFAULT_CONTENT
  } catch {
    return DEFAULT_CONTENT
  }
}

export function writeCache(content: SiteContent) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(content))
  } catch {
    /* storage unavailable */
  }
}

/** Shows cached/default content immediately, then swaps in Firestore content when it arrives. */
export function useContent(): SiteContent {
  const [content, setContent] = useState<SiteContent>(readCache)
  useEffect(() => {
    let alive = true
    import('./firebase')
      .then(({ fetchContent }) => fetchContent())
      .catch(() => null)
      .then((remote) => {
        if (!alive || !remote) return
        setContent(remote)
        writeCache(remote)
      })
    return () => {
      alive = false
    }
  }, [])
  return content
}
