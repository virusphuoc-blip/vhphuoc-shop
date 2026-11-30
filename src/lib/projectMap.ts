import { isSafeUrl, type SiteContent } from './content'

export const GROUPS = ['Học tập', 'Bán hàng', 'Tiện ích', 'Giải trí', 'Khác'] as const
export type Group = (typeof GROUPS)[number]

export const STATUSES = ['Đang chạy', 'Bảo trì', 'Sắp ra mắt'] as const
export type Status = (typeof STATUSES)[number]

export interface MapProject {
  id: string
  name: string
  description: string
  url: string
  group: Group
  status: Status
  adminUrl: string
  repoUrl: string
}

export const MAX_MAP_PROJECTS = 100

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const link = (v: unknown) => {
  const s = str(v, 500)
  return s && isSafeUrl(s) ? s : ''
}

/** Accepts either `{ projects: [...] }` or a bare array; drops invalid entries. */
export function normalizeProjectMap(raw: unknown): MapProject[] {
  const list = Array.isArray(raw) ? raw : raw && typeof raw === 'object' ? (raw as { projects?: unknown }).projects : null
  if (!Array.isArray(list)) return []
  const out: MapProject[] = []
  const seen = new Set<string>()
  for (const item of list.slice(0, MAX_MAP_PROJECTS)) {
    if (!item || typeof item !== 'object') continue
    const p = item as Record<string, unknown>
    const name = str(p.name, 120)
    if (!name) continue
    let id = str(p.id, 60) || newMapId()
    while (seen.has(id)) id = newMapId()
    seen.add(id)
    out.push({
      id,
      name,
      description: str(p.description, 300),
      url: link(p.url),
      group: (GROUPS as readonly string[]).includes(p.group as string) ? (p.group as Group) : 'Khác',
      status: (STATUSES as readonly string[]).includes(p.status as string) ? (p.status as Status) : 'Đang chạy',
      adminUrl: link(p.adminUrl),
      repoUrl: link(p.repoUrl),
    })
  }
  return out
}

export function newMapId(): string {
  return `p-${Math.random().toString(36).slice(2, 10)}`
}

const SALES_IDS = new Set(['vhp-shop', '2hand'])

/** Builds a starting map from the public homepage list (no admin or repo links). */
export function mapFromHomepage(content: SiteContent): MapProject[] {
  return content.projects.map((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    url: p.url,
    group: SALES_IDS.has(p.id)
      ? 'Bán hàng'
      : p.tag === 'Học tập'
        ? 'Học tập'
        : p.tag === 'Trò chơi'
          ? 'Giải trí'
          : p.tag === 'Công cụ'
            ? 'Tiện ích'
            : 'Khác',
    status: p.comingSoon ? 'Sắp ra mắt' : 'Đang chạy',
    adminUrl: '',
    repoUrl: p.url.startsWith('https://github.com/') ? p.url : '',
  }))
}

export function hostOf(url: string): string {
  try {
    const u = new URL(url)
    return (u.hostname + u.pathname).replace(/\/$/, '')
  } catch {
    return url
  }
}
