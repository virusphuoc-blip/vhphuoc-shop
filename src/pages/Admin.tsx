import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import type { User } from 'firebase/auth'
import {
  DEFAULT_CONTENT,
  MAX_PROJECTS,
  TAGS,
  isEmail,
  isSafeUrl,
  newId,
  type Project,
  type SiteContent,
  type Tag,
} from '../lib/content'
import {
  fetchContent,
  isAdmin,
  isFirebaseConfigured,
  login,
  logout,
  onAdminState,
  saveContent,
  type LoginError,
} from '../lib/firebase'
import { writeCache } from '../lib/useContent'
import { LogoMark } from '../components/Icons'
import Footer from '../components/Footer'

const input =
  'w-full rounded-xl bg-white/[0.06] px-3 py-2.5 text-[15px] text-white ring-1 ring-white/10 placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/70'
const btn = 'rounded-xl px-4 py-2.5 text-sm font-bold transition disabled:opacity-50'
const btnGhost = `${btn} bg-white/10 ring-1 ring-white/15 hover:bg-white/15`

function Shell({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#0b0820]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-3">
          <a href="#" className="flex items-center gap-2 font-extrabold">
            <LogoMark className="h-8 w-8" />
            <span>Quản trị</span>
          </a>
          {right}
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">{children}</main>
      <Footer email={DEFAULT_CONTENT.email} />
    </div>
  )
}

const LOGIN_MESSAGES: Record<LoginError, string> = {
  invalid: 'Sai tên đăng nhập hoặc mật khẩu.',
  'too-many': 'Đăng nhập sai quá nhiều lần. Vui lòng thử lại sau ít phút.',
  network: 'Lỗi mạng. Kiểm tra kết nối rồi thử lại.',
  unknown: 'Không đăng nhập được. Vui lòng thử lại.',
}

function LoginForm() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<LoginError | null>(null)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    const err = await login(username, password)
    setBusy(false)
    if (err) {
      setError(err)
      setPassword('')
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto mt-6 max-w-sm space-y-4 rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10" data-testid="login-form">
      <h1 className="text-xl font-extrabold">Đăng nhập quản trị</h1>
      <label className="block text-sm">
        <span className="mb-1 block text-white/70">Tên đăng nhập</span>
        <input className={input} value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" autoCapitalize="none" spellCheck={false} required name="username" />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block text-white/70">Mật khẩu</span>
        <input className={input} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required name="password" />
      </label>
      {error && (
        <p role="alert" className="rounded-xl bg-red-500/15 px-3 py-2 text-sm text-red-200 ring-1 ring-red-400/30" data-testid="login-error">
          {LOGIN_MESSAGES[error]}
        </p>
      )}
      <button type="submit" disabled={busy} className={`${btn} brand-gradient w-full`}>
        {busy ? 'Đang đăng nhập…' : 'Đăng nhập'}
      </button>
    </form>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-white/70">{label}</span>
      {children}
    </label>
  )
}

function Card({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-lg font-extrabold">{title}</h2>
        {action}
      </div>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

function validate(c: SiteContent): string[] {
  const errs: string[] = []
  if (!c.hero.title.trim()) errs.push('Tiêu đề hero không được để trống.')
  if (!c.projects.length) errs.push('Cần ít nhất 1 dự án.')
  c.projects.forEach((p, i) => {
    if (!p.name.trim()) errs.push(`Dự án #${i + 1}: thiếu tên.`)
    if (!isSafeUrl(p.url)) errs.push(`Dự án #${i + 1}: link phải bắt đầu bằng https://`)
  })
  c.channels.forEach((ch, i) => {
    if (!ch.name.trim()) errs.push(`Kênh #${i + 1}: thiếu tên.`)
    if (!isSafeUrl(ch.url)) errs.push(`Kênh #${i + 1}: link không hợp lệ.`)
  })
  if (!isSafeUrl(c.tiktok.url)) errs.push('Link TikTok không hợp lệ.')
  if (!isEmail(c.email)) errs.push('Email không hợp lệ.')
  return errs
}

function Editor({ user }: { user: User }) {
  const [draft, setDraft] = useState<SiteContent | null>(null)
  const [fromFirestore, setFromFirestore] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [status, setStatus] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)
  const [errors, setErrors] = useState<string[]>([])
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchContent().then((remote) => {
      setFromFirestore(!!remote)
      setDraft(structuredClone(remote ?? DEFAULT_CONTENT))
    })
  }, [])

  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  if (!draft) return <p className="py-10 text-center text-white/60">Đang tải nội dung…</p>

  const update = (fn: (c: SiteContent) => void) => {
    const next = structuredClone(draft)
    fn(next)
    setDraft(next)
    setDirty(true)
    setStatus(null)
  }
  const setProject = (i: number, patch: Partial<Project>) => update((c) => Object.assign(c.projects[i], patch))
  const move = (i: number, dir: -1 | 1) =>
    update((c) => {
      const j = i + dir
      ;[c.projects[i], c.projects[j]] = [c.projects[j], c.projects[i]]
    })

  async function save() {
    if (!draft) return
    const errs = validate(draft)
    setErrors(errs)
    if (errs.length) return
    setSaving(true)
    try {
      await saveContent(draft)
      writeCache(draft)
      setDirty(false)
      setFromFirestore(true)
      setStatus({ kind: 'ok', text: 'Đã lưu lên Firestore.' })
    } catch (e) {
      const code = (e as { code?: string }).code ?? ''
      setStatus({
        kind: 'error',
        text: code === 'permission-denied' ? 'Không có quyền ghi (kiểm tra firestore.rules).' : 'Lưu thất bại. Kiểm tra mạng rồi thử lại.',
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4 pb-24" data-testid="editor">
      <p className="text-sm text-white/60">
        Đăng nhập: <strong className="text-white/85">{user.email}</strong>
        {!fromFirestore && <span className="mt-1 block text-amber-300">Chưa có dữ liệu trên Firestore — đang dùng nội dung mặc định. Bấm “Lưu” để tạo.</span>}
      </p>

      <Card title="Hero">
        <Field label="Tiêu đề">
          <input className={input} value={draft.hero.title} onChange={(e) => update((c) => { c.hero.title = e.target.value })} data-testid="hero-title" />
        </Field>
        <Field label="Mô tả ngắn">
          <textarea className={`${input} min-h-20`} value={draft.hero.subtitle} onChange={(e) => update((c) => { c.hero.subtitle = e.target.value })} data-testid="hero-subtitle" />
        </Field>
      </Card>

      <Card
        title={`Dự án (${draft.projects.length})`}
        action={
          <button
            type="button"
            className={btnGhost}
            disabled={draft.projects.length >= MAX_PROJECTS}
            onClick={() => update((c) => { c.projects.push({ id: newId(), name: '', description: '', url: 'https://', tag: 'Công cụ', icon: '✨' }) })}
            data-testid="add-project"
          >
            + Thêm
          </button>
        }
      >
        {draft.projects.map((p, i) => (
          <div key={p.id} className="space-y-2 rounded-xl bg-black/20 p-3 ring-1 ring-white/10" data-testid="project-editor">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-white/50">#{i + 1}</span>
              <div className="flex gap-1">
                <button type="button" className={`${btnGhost} px-3 py-1.5`} disabled={i === 0} onClick={() => move(i, -1)} aria-label={`Đưa dự án ${i + 1} lên`}>↑</button>
                <button type="button" className={`${btnGhost} px-3 py-1.5`} disabled={i === draft.projects.length - 1} onClick={() => move(i, 1)} aria-label={`Đưa dự án ${i + 1} xuống`}>↓</button>
                <button
                  type="button"
                  className={`${btn} bg-red-500/15 px-3 py-1.5 text-red-200 ring-1 ring-red-400/30 hover:bg-red-500/25`}
                  onClick={() => { if (window.confirm(`Xoá dự án "${p.name || `#${i + 1}`}"?`)) update((c) => { c.projects.splice(i, 1) }) }}
                  aria-label={`Xoá dự án ${i + 1}`}
                >
                  Xoá
                </button>
              </div>
            </div>
            <div className="grid grid-cols-[4.5rem_1fr] gap-2">
              <Field label="Icon">
                <input className={`${input} text-center text-xl`} value={p.icon} maxLength={8} onChange={(e) => setProject(i, { icon: e.target.value })} aria-label="Icon (emoji)" />
              </Field>
              <Field label="Tên">
                <input className={input} value={p.name} onChange={(e) => setProject(i, { name: e.target.value })} data-testid="project-name" />
              </Field>
            </div>
            <label className="flex items-center gap-2 text-sm text-white/80">
              <input type="checkbox" className="h-4 w-4 accent-fuchsia-500" checked={!!p.isNew} onChange={(e) => setProject(i, { isNew: e.target.checked || undefined })} />
              Gắn nhãn “Mới”
            </label>
            <label className="flex items-center gap-2 text-sm text-white/80">
              <input type="checkbox" className="h-4 w-4 accent-amber-400" checked={!!p.comingSoon} onChange={(e) => setProject(i, { comingSoon: e.target.checked || undefined })} />
              Gắn nhãn “Sắp ra mắt”
            </label>
            <Field label="Mô tả">
              <textarea className={`${input} min-h-16`} value={p.description} onChange={(e) => setProject(i, { description: e.target.value })} />
            </Field>
            <div className="grid grid-cols-[8rem_1fr] gap-2">
              <Field label="Nhóm">
                <select className={input} value={p.tag} onChange={(e) => setProject(i, { tag: e.target.value as Tag })}>
                  {TAGS.map((t) => (
                    <option key={t} value={t} className="bg-[#120c2b]">{t}</option>
                  ))}
                </select>
              </Field>
              <Field label="Link">
                <input className={input} type="url" inputMode="url" value={p.url} onChange={(e) => setProject(i, { url: e.target.value })} data-testid="project-url" />
              </Field>
            </div>
          </div>
        ))}
      </Card>

      <Card title="Kênh YouTube">
        {draft.channels.map((ch, i) => (
          <div key={i} className="space-y-2 rounded-xl bg-black/20 p-3 ring-1 ring-white/10">
            <div className="grid grid-cols-[4.5rem_1fr] gap-2">
              <Field label="Icon">
                <input className={`${input} text-center text-xl`} value={ch.icon} maxLength={8} onChange={(e) => update((c) => { c.channels[i].icon = e.target.value })} />
              </Field>
              <Field label="Tên kênh">
                <input className={input} value={ch.name} onChange={(e) => update((c) => { c.channels[i].name = e.target.value })} />
              </Field>
            </div>
            <Field label="Mô tả">
              <input className={input} value={ch.description} onChange={(e) => update((c) => { c.channels[i].description = e.target.value })} />
            </Field>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Handle">
                <input className={input} value={ch.handle} onChange={(e) => update((c) => { c.channels[i].handle = e.target.value })} />
              </Field>
              <Field label="Link">
                <input className={input} type="url" value={ch.url} onChange={(e) => update((c) => { c.channels[i].url = e.target.value })} />
              </Field>
            </div>
          </div>
        ))}
      </Card>

      <Card title="Liên hệ">
        <div className="grid grid-cols-2 gap-2">
          <Field label="TikTok handle">
            <input className={input} value={draft.tiktok.handle} onChange={(e) => update((c) => { c.tiktok.handle = e.target.value })} />
          </Field>
          <Field label="Link TikTok">
            <input className={input} type="url" value={draft.tiktok.url} onChange={(e) => update((c) => { c.tiktok.url = e.target.value })} />
          </Field>
        </div>
        <Field label="Email">
          <input className={input} type="email" value={draft.email} onChange={(e) => update((c) => { c.email = e.target.value })} />
        </Field>
      </Card>

      <button
        type="button"
        className={`${btnGhost} w-full`}
        onClick={() => { if (window.confirm('Đưa toàn bộ form về nội dung mặc định? (Chưa lưu cho đến khi bấm Lưu)')) { setDraft(structuredClone(DEFAULT_CONTENT)); setDirty(true) } }}
      >
        Khôi phục nội dung mặc định
      </button>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#0b0820]/95 backdrop-blur">
        <div className="mx-auto max-w-3xl space-y-2 px-4 py-3">
          {errors.length > 0 && (
            <ul role="alert" className="max-h-28 overflow-auto rounded-xl bg-red-500/15 px-3 py-2 text-sm text-red-200 ring-1 ring-red-400/30">
              {errors.map((e) => <li key={e}>{e}</li>)}
            </ul>
          )}
          {status && (
            <p role="status" className={`text-sm ${status.kind === 'ok' ? 'text-emerald-300' : 'text-red-300'}`} data-testid="save-status">
              {status.text}
            </p>
          )}
          <div className="flex items-center gap-2">
            <span className="flex-1 text-xs text-white/50">{dirty ? 'Có thay đổi chưa lưu' : 'Đã đồng bộ'}</span>
            <a href="#" className={btnGhost}>Xem trang</a>
            <button type="button" className={`${btn} brand-gradient`} disabled={saving || !dirty} onClick={save} data-testid="save">
              {saving ? 'Đang lưu…' : 'Lưu'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Admin() {
  const [user, setUser] = useState<User | null | undefined>(undefined)

  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Quản trị — VHP Media'
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'
    document.head.appendChild(robots)
    return () => {
      document.title = prevTitle
      robots.remove()
    }
  }, [])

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

  if (!isFirebaseConfigured) {
    return (
      <Shell>
        <div className="mx-auto mt-6 max-w-sm rounded-2xl bg-amber-400/10 p-5 text-amber-100 ring-1 ring-amber-400/30" data-testid="not-configured">
          <h1 className="text-lg font-extrabold">Chưa cấu hình Firebase</h1>
          <p className="mt-2 text-sm">Trang quản trị cần các biến môi trường VITE_FIREBASE_*. Trang chủ vẫn hiển thị nội dung mặc định.</p>
        </div>
      </Shell>
    )
  }

  const admin = isAdmin(user ?? null)
  return (
    <Shell
      right={
        admin && (
          <button type="button" className={btnGhost} onClick={() => logout()} data-testid="logout">
            Đăng xuất
          </button>
        )
      }
    >
      {user === undefined ? (
        <p className="py-10 text-center text-white/60">Đang kiểm tra đăng nhập…</p>
      ) : admin ? (
        <Editor user={user!} />
      ) : (
        <LoginForm />
      )}
    </Shell>
  )
}
