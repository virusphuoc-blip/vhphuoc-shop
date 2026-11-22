import { CHANNELS, CONTACTS, EMAIL, PROJECTS, TAG_STYLES } from './data'
import type { Contact } from './data'
import { ArrowIcon, CodeIcon, LogoMark, MailIcon, MusicIcon, PlayIcon } from './components/Icons'
import { VERSION } from './version'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

function ContactIcon({ icon }: { icon: Contact['icon'] }) {
  if (icon === 'tiktok') return <MusicIcon />
  if (icon === 'github') return <CodeIcon />
  return <MailIcon />
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-[#0b0820]/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a href="#top" className="flex items-center gap-2 font-extrabold tracking-tight">
          <LogoMark className="h-8 w-8" />
          <span>VHP Media</span>
        </a>
        <nav className="flex gap-4 text-sm text-white/70">
          <a href="#du-an" className="hover:text-white">Dự án</a>
          <a href="#kenh" className="hover:text-white">Kênh</a>
          <a href="#lien-he" className="hover:text-white">Liên hệ</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-600/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-fuchsia-600/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-orange-500/30 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-4 pb-14 pt-12 text-center sm:pb-20 sm:pt-20">
        <LogoMark className="mx-auto h-20 w-20 shadow-2xl shadow-fuchsia-500/40 sm:h-24 sm:w-24" />
        <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-7xl">
          <span className="brand-text">VHP Media</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-white/80 sm:text-lg">
          Ngôi nhà chung của các ứng dụng, trò chơi và kênh video{' '}
          <strong className="text-white">miễn phí</strong> của VH Phước.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#du-an" className="brand-gradient rounded-full px-6 py-3 font-bold shadow-lg shadow-fuchsia-500/30 transition hover:brightness-110">
            Xem dự án
          </a>
          <a href="#kenh" className="rounded-full bg-white/10 px-6 py-3 font-bold ring-1 ring-white/20 transition hover:bg-white/15">
            Kênh video
          </a>
        </div>
        <p className="mt-6 text-xs text-white/50">Không cần đăng nhập · Không thu thập dữ liệu · 100% miễn phí</p>
      </div>
    </section>
  )
}

function SectionTitle({ id, title, subtitle }: { id: string; title: string; subtitle: string }) {
  return (
    <div id={id} className="scroll-mt-20">
      <h2 className="text-2xl font-extrabold sm:text-3xl">{title}</h2>
      <p className="mt-1 text-sm text-white/60">{subtitle}</p>
    </div>
  )
}

function Projects() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <SectionTitle id="du-an" title="Dự án miễn phí" subtitle={`${PROJECTS.length} ứng dụng, trò chơi và công cụ — mở là dùng ngay.`} />
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p) => (
          <li key={p.url} className="flex flex-col rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10 transition hover:bg-white/[0.07] hover:ring-white/20">
            <div className="flex items-start gap-3">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${p.gradient} text-2xl shadow-lg`} aria-hidden="true">
                {p.emoji}
              </div>
              <div className="min-w-0">
                <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${TAG_STYLES[p.tag]}`}>{p.tag}</span>
                <h3 className="mt-1 font-bold leading-snug">{p.name}</h3>
              </div>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">{p.description}</p>
            <a {...ext} href={p.url} className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold ring-1 ring-white/15 transition hover:bg-white hover:text-[#0b0820]" aria-label={`Mở ${p.name} (tab mới)`}>
              Mở ứng dụng <ArrowIcon />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Channels() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <SectionTitle id="kenh" title="Kênh video" subtitle="Theo dõi để không bỏ lỡ video mới." />
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {CHANNELS.map((c) => (
          <li key={c.url} className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${c.gradient} p-[1px]`}>
            <div className="flex h-full flex-col gap-4 rounded-2xl bg-[#120c2b]/85 p-4 sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-4">
              <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${c.gradient} text-2xl`} aria-hidden="true">
                {c.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold">{c.name}</h3>
                <p className="text-sm text-white/70">{c.description}</p>
                <p className="truncate text-xs text-white/50">YouTube · {c.handle}</p>
              </div>
              </div>
              <a {...ext} href={c.url} className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full bg-red-600 px-4 py-2.5 text-sm font-bold transition hover:bg-red-500" aria-label={`Đăng ký kênh ${c.name} (tab mới)`}>
                <PlayIcon /> Đăng ký
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Follow() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <SectionTitle id="lien-he" title="Theo dõi & liên hệ" subtitle="Góp ý, báo lỗi hay ý tưởng mới — luôn chào đón!" />
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {CONTACTS.map((c) => (
          <li key={c.label}>
            <a {...ext} href={c.url} className="flex items-center gap-3 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10 transition hover:bg-white/[0.08]">
              <span className="brand-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                <ContactIcon icon={c.icon} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-white/60">{c.label}</span>
                <span className="block truncate font-semibold">{c.value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Footer() {
  return (
    <footer className="mt-8 border-t border-white/10">
      <div className="mx-auto max-w-5xl px-4 py-8 text-center text-sm text-white/60">
        <p>© 2026 VH Phước. Mọi nội dung thuộc về VH Phước.</p>
        <p className="mt-1">
          Liên hệ:{' '}
          <a {...ext} href={`mailto:${EMAIL}`} className="text-white/80 underline-offset-2 hover:underline">
            {EMAIL}
          </a>
        </p>
        <p className="mt-1 text-xs text-white/40">VHP Media v{VERSION}</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Channels />
        <Follow />
      </main>
      <Footer />
    </>
  )
}
