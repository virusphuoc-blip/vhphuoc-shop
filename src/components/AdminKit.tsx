import { useState, type FormEvent, type ReactNode } from 'react'
import { DEFAULT_CONTENT } from '../lib/content'
import { login, type LoginError } from '../lib/firebase'
import { btn, input } from '../lib/ui'
import { LogoMark } from './Icons'
import Footer from './Footer'

export function Shell({ title, children, right, wide }: { title: string; children: ReactNode; right?: ReactNode; wide?: boolean }) {
  const w = wide ? 'max-w-5xl' : 'max-w-3xl'
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#0b0820]/85 backdrop-blur-md">
        <div className={`mx-auto flex ${w} items-center justify-between gap-2 px-4 py-3`}>
          <a href="#" className="flex items-center gap-2 font-extrabold">
            <LogoMark className="h-8 w-8" />
            <span>{title}</span>
          </a>
          {right}
        </div>
      </header>
      <main className={`mx-auto w-full ${w} flex-1 px-4 py-6`}>{children}</main>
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

export function LoginForm({ heading = 'Đăng nhập quản trị' }: { heading?: string }) {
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
      <h1 className="text-xl font-extrabold">{heading}</h1>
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

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-white/70">{label}</span>
      {children}
    </label>
  )
}

export function NotConfigured() {
  return (
    <div className="mx-auto mt-6 max-w-sm rounded-2xl bg-amber-400/10 p-5 text-amber-100 ring-1 ring-amber-400/30" data-testid="not-configured">
      <h1 className="text-lg font-extrabold">Chưa cấu hình Firebase</h1>
      <p className="mt-2 text-sm">Trang quản trị cần các biến môi trường VITE_FIREBASE_*. Trang chủ vẫn hiển thị nội dung mặc định.</p>
    </div>
  )
}
