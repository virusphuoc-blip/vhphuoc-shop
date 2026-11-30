import { useEffect, useMemo, useState, type ChangeEvent } from 'react'
import { fold, isSafeUrl, type SiteContent } from '../lib/content'
import { fetchProjectMap, isAdmin, isFirebaseConfigured, logout, saveProjectMap } from '../lib/firebase'
import {
  GROUPS,
  MAX_MAP_PROJECTS,
  STATUSES,
  hostOf,
  mapFromHomepage,
  newMapId,
  normalizeProjectMap,
  type Group,
  type MapProject,
  type Status,
} from '../lib/projectMap'
import { Field, LoginForm, NotConfigured, Shell } from '../components/AdminKit'
import { btn, btnGhost, input } from '../lib/ui'
import { useAdminUser, useNoIndex } from '../lib/useAdminUser'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const GROUP_ICON: Record<Group, string> = { 'Học tập': '📚', 'Bán hàng': '🛒', 'Tiện ích': '🧰', 'Giải trí': '🎮', Khác: '🧭' }
const STATUS_STYLE: Record<Status, string> = {
  'Đang chạy': 'bg-emerald-400/15 text-emerald-200 ring-emerald-300/40',
  'Bảo trì': 'bg-amber-400/15 text-amber-200 ring-amber-300/40',
  'Sắp ra mắt': 'bg-sky-400/15 text-sky-200 ring-sky-300/40',
}

type Load = 'loading' | 'ready' | 'missing' | 'denied' | 'network'

function validate(list: MapProject[]): string[] {
  const errs: string[] = []
  if (list.length > MAX_MAP_PROJECTS) errs.push(`Tối đa ${MAX_MAP_PROJECTS} dự án.`)
  list.forEach((p, i) => {
    const n = p.name.trim() || `Dự án #${i + 1}`
    if (!p.name.trim()) errs.push(`Dự án #${i + 1}: thiếu tên.`)
    for (const [k, label] of [['url', 'link'], ['adminUrl', 'link quản trị'], ['repoUrl', 'repo']] as const)
      if (p[k] && !isSafeUrl(p[k])) errs.push(`${n}: ${label} phải bắt đầu bằng https://`)
  })
  return errs
}

function StatusPill({ status }: { status: Status }) {
  return <span className={`inline-block shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ring-1 ${STATUS_STYLE[status]}`} data-testid="node-status">{status}</span>
}

function LinkChip({ href, children, testid }: { href: string; children: string; testid: string }) {
  return (
    <a {...ext} href={href} className="inline-flex max-w-full items-center gap-1 truncate rounded-lg bg-white/[0.07] px-2 py-1 text-xs font-semibold text-white/85 ring-1 ring-white/10 hover:bg-white/15" data-testid={testid}>
      {children}
    </a>
  )
}

function NodeView({ p }: { p: MapProject }) {
  return (
    <div className="rounded-2xl bg-white/[0.04] p-3 ring-1 ring-white/10">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold leading-snug" data-testid="node-name">{p.name}</h3>
        <StatusPill status={p.status} />
      </div>
      {p.description && <p className="mt-1 line-clamp-2 text-sm text-white/65">{p.description}</p>}
      <div className="mt-2 flex flex-wrap gap-1.5">
        {p.url && <LinkChip href={p.url} testid="node-url">{`🌐 ${hostOf(p.url)}`}</LinkChip>}
        {p.adminUrl && <LinkChip href={p.adminUrl} testid="node-admin">⚙️ Quản trị</LinkChip>}
        {p.repoUrl && <LinkChip href={p.repoUrl} testid="node-repo">{`📦 ${hostOf(p.repoUrl).replace(/^github\.com\//, '')}`}</LinkChip>}
      </div>
    </div>
  )
}

function NodeEditor({ p, onChange, onDelete, onMove }: { p: MapProject; onChange: (patch: Partial<MapProject>) => void; onDelete: () => void; onMove: (d: -1 | 1) => void }) {
  return (
    <div className="space-y-2 rounded-2xl bg-white/[0.06] p-3 ring-1 ring-fuchsia-400/30" data-testid="node-editor">
      <Field label="Tên dự án">
        <input className={input} value={p.name} onChange={(e) => onChange({ name: e.target.value })} data-testid="edit-name" />
      </Field>
      <Field label="Mô tả 1 dòng">
        <input className={input} value={p.description} onChange={(e) => onChange({ description: e.target.value })} />
      </Field>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Nhóm">
          <select className={input} value={p.group} onChange={(e) => onChange({ group: e.target.value as Group })} data-testid="edit-group">
            {GROUPS.map((g) => <option key={g} className="bg-[#0b0820]">{g}</option>)}
          </select>
        </Field>
        <Field label="Trạng thái">
          <select className={input} value={p.status} onChange={(e) => onChange({ status: e.target.value as Status })} data-testid="edit-status">
            {STATUSES.map((s) => <option key={s} className="bg-[#0b0820]">{s}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Domain / link">
        <input className={input} value={p.url} inputMode="url" placeholder="https://…" onChange={(e) => onChange({ url: e.target.value.trim() })} />
      </Field>
      <Field label="Trang quản trị (nếu có)">
        <input className={input} value={p.adminUrl} inputMode="url" placeholder="https://…" onChange={(e) => onChange({ adminUrl: e.target.value.trim() })} />
      </Field>
      <Field label="Repo GitHub (nếu có)">
        <input className={input} value={p.repoUrl} inputMode="url" placeholder="https://github.com/…" onChange={(e) => onChange({ repoUrl: e.target.value.trim() })} />
      </Field>
      <div className="flex gap-2">
        <button type="button" className={btnGhost} onClick={() => onMove(-1)} aria-label={`Đưa ${p.name} lên`}>↑</button>
        <button type="button" className={btnGhost} onClick={() => onMove(1)} aria-label={`Đưa ${p.name} xuống`}>↓</button>
        <span className="flex-1" />
        <button type="button" className={`${btn} bg-red-500/15 text-red-200 ring-1 ring-red-400/30`} onClick={onDelete} aria-label={`Xoá ${p.name}`}>Xoá</button>
      </div>
    </div>
  )
}

function ImportBox({ onImport }: { onImport: (list: MapProject[]) => void }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  function apply(raw: string) {
    try {
      const list = normalizeProjectMap(JSON.parse(raw))
      if (!list.length) throw new Error('empty')
      setError('')
      onImport(list)
    } catch {
      setError('JSON không hợp lệ hoặc không có dự án nào.')
    }
  }
  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (f) apply(await f.text())
    e.target.value = ''
  }
  return (
    <div className="space-y-2" data-testid="import-box">
      <textarea className={`${input} min-h-24 font-mono text-xs`} value={text} onChange={(e) => setText(e.target.value)} placeholder='Dán JSON dạng { "projects": [ … ] }' data-testid="import-text" />
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnGhost} disabled={!text.trim()} onClick={() => apply(text)} data-testid="import-apply">Nhập từ ô trên</button>
        <label className={`${btnGhost} cursor-pointer`}>
          Chọn tệp JSON
          <input type="file" accept="application/json,.json" className="sr-only" onChange={onFile} />
        </label>
      </div>
    </div>
  )
}

function MapView({ content }: { content: SiteContent }) {
  const [load, setLoad] = useState<Load>('loading')
  const [saved, setSaved] = useState<MapProject[]>([])
  const [draft, setDraft] = useState<MapProject[] | null>(null)
  const [query, setQuery] = useState('')
  const [showImport, setShowImport] = useState(false)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  useEffect(() => {
    let alive = true
    fetchProjectMap().then((r) => {
      if (!alive) return
      if (!r.ok) return setLoad(r.error)
      setSaved(r.projects ?? [])
      setLoad(r.projects ? 'ready' : 'missing')
    })
    return () => {
      alive = false
    }
  }, [])

  const editing = draft !== null
  const list = draft ?? saved
  const errors = editing ? validate(draft) : []

  const shown = useMemo(() => {
    const q = fold(query.trim())
    return q ? list.filter((p) => fold(`${p.name} ${p.description} ${p.url} ${p.status} ${p.group}`).includes(q)) : list
  }, [list, query])

  const counts = STATUSES.map((s) => [s, list.filter((p) => p.status === s).length] as const)

  const patch = (id: string, ch: Partial<MapProject>) => setDraft((d) => d!.map((p) => (p.id === id ? { ...p, ...ch } : p)))
  const remove = (p: MapProject) => {
    if (window.confirm(`Xoá "${p.name}" khỏi sơ đồ?`)) setDraft((d) => d!.filter((x) => x.id !== p.id))
  }
  const move = (p: MapProject, dir: -1 | 1) =>
    setDraft((d) => {
      const arr = [...d!]
      const same = arr.map((x, i) => [x, i] as const).filter(([x]) => x.group === p.group)
      const k = same.findIndex(([x]) => x.id === p.id)
      const other = same[k + dir]
      if (!other) return arr
      const i = same[k][1]
      const j = other[1]
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
      return arr
    })
  const add = (group: Group) =>
    setDraft((d) => [...d!, { id: newMapId(), name: 'Dự án mới', description: '', url: '', group, status: 'Sắp ra mắt', adminUrl: '', repoUrl: '' }])

  async function save() {
    if (!draft || errors.length) return
    setSaving(true)
    setMsg(null)
    try {
      await saveProjectMap(draft)
      setSaved(draft)
      setDraft(null)
      setLoad('ready')
      setMsg({ ok: true, text: 'Đã lưu sơ đồ lên Firestore.' })
    } catch (e) {
      const denied = String((e as { code?: string }).code ?? '').includes('permission-denied')
      setMsg({ ok: false, text: denied ? 'Firestore từ chối ghi — kiểm tra rules đã đăng chưa.' : 'Lưu thất bại. Kiểm tra mạng rồi thử lại.' })
    } finally {
      setSaving(false)
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify({ projects: list }, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'so-do-du-an.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const startDraft = (l: MapProject[]) => {
    setDraft(l)
    setShowImport(false)
    setMsg(null)
  }

  if (load === 'loading') return <p className="py-10 text-center text-white/60">Đang tải sơ đồ…</p>
  if (load === 'denied' || load === 'network')
    return (
      <div className="mx-auto mt-6 max-w-md rounded-2xl bg-amber-400/10 p-5 text-amber-100 ring-1 ring-amber-400/30" data-testid="map-error">
        <h1 className="text-lg font-extrabold">{load === 'denied' ? 'Firestore chưa cho phép đọc sơ đồ' : 'Không tải được sơ đồ'}</h1>
        <p className="mt-2 text-sm">
          {load === 'denied'
            ? 'Cần đăng bản firestore.rules mới (có mục private/projectMap) trong Firebase console rồi tải lại trang.'
            : 'Lỗi mạng. Kiểm tra kết nối rồi tải lại trang.'}
        </p>
      </div>
    )

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold">Sơ đồ dự án</h1>
        <p className="mt-1 text-sm text-white/60">Trang riêng — chỉ tài khoản quản trị xem được.</p>
      </div>

      {load === 'missing' && !editing && (
        <section className="space-y-3 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10" data-testid="map-empty">
          <p className="text-sm text-white/75">Chưa có sơ đồ trên Firestore. Nhập tệp JSON sơ đồ, hoặc tạo nhanh từ danh sách trang chủ rồi bổ sung link quản trị / repo.</p>
          <ImportBox onImport={startDraft} />
          <button type="button" className={btnGhost} onClick={() => startDraft(mapFromHomepage(content))} data-testid="seed-home">Tạo từ danh sách trang chủ</button>
        </section>
      )}

      {(load === 'ready' || editing) && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <input type="search" className={`${input} min-w-0 flex-1 basis-48`} placeholder="Tìm dự án, domain, trạng thái…" value={query} onChange={(e) => setQuery(e.target.value)} data-testid="map-search" />
            {!editing ? (
              <>
                <button type="button" className={`${btn} brand-gradient`} onClick={() => startDraft(saved)} data-testid="map-edit">Sửa</button>
                <button type="button" className={btnGhost} onClick={exportJson}>Xuất JSON</button>
                <button type="button" className={btnGhost} onClick={() => setShowImport((v) => !v)}>Nhập JSON</button>
              </>
            ) : (
              <>
                <button type="button" className={btnGhost} onClick={() => setDraft(null)} data-testid="map-cancel">Huỷ</button>
                <button type="button" className={`${btn} brand-gradient`} disabled={saving || errors.length > 0} onClick={save} data-testid="map-save">{saving ? 'Đang lưu…' : 'Lưu'}</button>
              </>
            )}
          </div>
          {showImport && !editing && <ImportBox onImport={startDraft} />}
          {errors.length > 0 && (
            <ul role="alert" className="rounded-xl bg-red-500/15 px-3 py-2 text-sm text-red-200 ring-1 ring-red-400/30">
              {errors.map((e) => <li key={e}>{e}</li>)}
            </ul>
          )}

          <div className="rounded-2xl bg-white/[0.03] p-3 ring-1 ring-white/10 sm:p-4" data-testid="map-tree">
            <div className="flex flex-wrap items-center gap-2">
              <span className="brand-gradient rounded-xl px-3 py-1.5 font-extrabold shadow-md shadow-fuchsia-500/30">VH Phước</span>
              <span className="text-sm text-white/70" data-testid="map-total">{list.length} dự án</span>
              {counts.map(([s, n]) => n > 0 && <span key={s} className={`rounded-full px-2 py-0.5 text-[11px] font-bold ring-1 ${STATUS_STYLE[s]}`}>{s}: {n}</span>)}
            </div>
            <ul className="ml-3 mt-3 space-y-3 border-l border-white/15 pl-4">
              {GROUPS.map((g) => {
                const items = shown.filter((p) => p.group === g)
                if (!items.length && !editing) return null
                return (
                  <li key={g} className="relative before:absolute before:-left-4 before:top-4 before:h-px before:w-4 before:bg-white/15" data-testid="map-group">
                    <details open>
                      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-xl px-2 py-1.5 font-bold hover:bg-white/5">
                        <span aria-hidden>{GROUP_ICON[g]}</span>
                        <span data-testid="group-name">{g}</span>
                        <span className="rounded-full bg-white/10 px-2 text-xs text-white/70">{items.length}</span>
                      </summary>
                      <ul className="ml-3 mt-2 space-y-2 border-l border-white/10 pl-4">
                        {items.map((p) => (
                          <li key={p.id} className="relative before:absolute before:-left-4 before:top-6 before:h-px before:w-4 before:bg-white/10" data-testid="map-node">
                            {editing ? <NodeEditor p={p} onChange={(ch) => patch(p.id, ch)} onDelete={() => remove(p)} onMove={(d) => move(p, d)} /> : <NodeView p={p} />}
                          </li>
                        ))}
                        {editing && (
                          <li>
                            <button type="button" className={`${btnGhost} w-full`} onClick={() => add(g)}>+ Thêm dự án vào {g}</button>
                          </li>
                        )}
                      </ul>
                    </details>
                  </li>
                )
              })}
            </ul>
            {!shown.length && <p className="mt-3 text-sm text-white/60">Không có dự án phù hợp.</p>}
          </div>
        </>
      )}
      {msg && <p role="status" className={`text-sm ${msg.ok ? 'text-emerald-300' : 'text-red-300'}`} data-testid="map-msg">{msg.text}</p>}
    </div>
  )
}

export default function ProjectMap({ content }: { content: SiteContent }) {
  useNoIndex('Sơ đồ dự án — VHP Media')
  const user = useAdminUser()
  if (!isFirebaseConfigured)
    return (
      <Shell title="Sơ đồ dự án">
        <NotConfigured />
      </Shell>
    )
  const admin = isAdmin(user ?? null)
  return (
    <Shell
      title="Sơ đồ dự án"
      wide
      right={admin && <button type="button" className={btnGhost} onClick={() => logout()} data-testid="logout">Đăng xuất</button>}
    >
      {user === undefined ? (
        <p className="py-10 text-center text-white/60">Đang kiểm tra đăng nhập…</p>
      ) : admin ? (
        <MapView content={content} />
      ) : (
        <LoginForm heading="Đăng nhập để xem sơ đồ" />
      )}
    </Shell>
  )
}
