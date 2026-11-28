import { useMemo, useState } from 'react'
import {
  CHANNEL_GRADIENTS,
  TAGS,
  TAG_GRADIENTS,
  TAG_STYLES,
  fold,
  linkLabel,
  type SiteContent,
  type Tag,
} from '../lib/content'
import { ArrowIcon, CloseIcon, LogoMark, MailIcon, MusicIcon, PlayIcon, SearchIcon } from '../components/Icons'
import Footer from '../components/Footer'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-[#0b0820]/75 backdrop-blur-md">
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

function Hero({ content }: { content: SiteContent }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="blob pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-indigo-600/50 blur-3xl" />
      <div className="blob blob-2 pointer-events-none absolute -right-24 top-6 h-80 w-80 rounded-full bg-fuchsia-600/45 blur-3xl" />
      <div className="blob blob-3 pointer-events-none absolute -bottom-10 left-1/4 h-64 w-64 rounded-full bg-orange-500/35 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-4 pb-14 pt-12 text-center sm:pb-24 sm:pt-20">
        <div className="logo-float mx-auto w-fit">
          <LogoMark className="h-20 w-20 drop-shadow-[0_12px_30px_rgba(217,70,239,0.55)] sm:h-24 sm:w-24" />
        </div>
        <span className="fade-up mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80 ring-1 ring-white/15">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> 100% miễn phí · Không cần đăng nhập
        </span>
        <h1 className="fade-up mt-4 text-5xl font-black tracking-tight sm:text-7xl" style={{ animationDelay: '80ms' }}>
          <span className="brand-text-anim">{content.hero.title}</span>
        </h1>
        <p className="fade-up mx-auto mt-4 max-w-xl text-base text-white/80 sm:text-lg" style={{ animationDelay: '160ms' }}>
          {content.hero.subtitle}
        </p>
        <div className="fade-up mt-8 flex flex-wrap justify-center gap-3" style={{ animationDelay: '240ms' }}>
          <a href="#du-an" className="brand-gradient rounded-full px-6 py-3 font-bold shadow-lg shadow-fuchsia-500/30 transition hover:-translate-y-0.5 hover:brightness-110">
            Xem dự án
          </a>
          <a href="#kenh" className="rounded-full bg-white/10 px-6 py-3 font-bold ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:bg-white/15">
            Kênh video
          </a>
        </div>
        <dl className="fade-up mx-auto mt-10 grid max-w-sm grid-cols-3 gap-2 text-center" style={{ animationDelay: '320ms' }}>
          {[
            [String(content.projects.length), 'dự án'],
            [String(content.channels.length), 'kênh video'],
            ['0đ', 'chi phí'],
          ].map(([n, label]) => (
            <div key={label} className="rounded-2xl bg-white/5 px-2 py-3 ring-1 ring-white/10">
              <dt className="sr-only">{label}</dt>
              <dd className="text-2xl font-black">{n}</dd>
              <dd className="text-[11px] text-white/60">{label}</dd>
            </div>
          ))}
        </dl>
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

function Projects({ content }: { content: SiteContent }) {
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState<Tag | null>(null)
  const counts = useMemo(() => {
    const c = Object.fromEntries(TAGS.map((t) => [t, 0])) as Record<Tag, number>
    content.projects.forEach((p) => c[p.tag]++)
    return c
  }, [content.projects])
  const visible = useMemo(() => {
    const q = fold(query.trim())
    return content.projects.filter(
      (p) => (!tag || p.tag === tag) && (!q || fold(`${p.name} ${p.description} ${p.tag}`).includes(q)),
    )
  }, [content.projects, query, tag])

  const chip = (active: boolean) =>
    `shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold ring-1 transition ${
      active ? 'brand-gradient text-white ring-transparent shadow-md shadow-fuchsia-500/25' : 'bg-white/5 text-white/75 ring-white/10 hover:bg-white/10'
    }`

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <SectionTitle id="du-an" title="Dự án miễn phí" subtitle={`${content.projects.length} ứng dụng, trò chơi và công cụ — mở là dùng ngay.`} />
      <div className="mt-5 space-y-3">
        <label className="relative block">
          <span className="sr-only">Tìm dự án</span>
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/45" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm dự án… (vd: QR, cờ, du lịch)"
            className="w-full rounded-2xl bg-white/[0.06] py-3 pl-11 pr-10 text-[15px] text-white ring-1 ring-white/10 placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/70"
            data-testid="search"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/60 hover:bg-white/10" aria-label="Xoá tìm kiếm">
              <CloseIcon />
            </button>
          )}
        </label>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label="Lọc theo nhóm">
          <button type="button" className={chip(tag === null)} aria-pressed={tag === null} onClick={() => setTag(null)}>
            Tất cả <span className="opacity-70">{content.projects.length}</span>
          </button>
          {TAGS.map((t) => (
            <button key={t} type="button" className={chip(tag === t)} aria-pressed={tag === t} onClick={() => setTag(tag === t ? null : t)}>
              {t} <span className="opacity-70">{counts[t]}</span>
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-white/[0.04] p-8 text-center ring-1 ring-white/10" data-testid="empty">
          <p className="text-3xl" aria-hidden="true">🔍</p>
          <p className="mt-2 font-semibold">Không tìm thấy dự án phù hợp</p>
          <button type="button" onClick={() => { setQuery(''); setTag(null) }} className="mt-3 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/15 hover:bg-white/15">
            Xem tất cả
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="project-grid">
          {visible.map((p) => (
            <li key={p.id} className="group relative flex flex-col rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.07] hover:shadow-2xl hover:shadow-fuchsia-900/40 hover:ring-fuchsia-400/40">
              <div className={`pointer-events-none absolute inset-x-6 -top-px h-px bg-gradient-to-r ${TAG_GRADIENTS[p.tag]} opacity-0 transition group-hover:opacity-100`} />
              <div className="flex items-start gap-3">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${TAG_GRADIENTS[p.tag]} text-2xl shadow-lg transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-110`} aria-hidden="true">
                  {p.icon}
                </div>
                <div className="min-w-0">
                  <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${TAG_STYLES[p.tag]}`}>{p.tag}</span>
                  {p.isNew && (
                    <span className="brand-gradient ml-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold text-white shadow-md shadow-fuchsia-500/30" data-testid="new-badge">
                      Mới
                    </span>
                  )}
                  {p.comingSoon && (
                    <span className="ml-1.5 inline-block rounded-full bg-amber-400/15 px-2 py-0.5 text-[11px] font-bold text-amber-200 ring-1 ring-amber-300/40" data-testid="soon-badge">
                      Sắp ra mắt
                    </span>
                  )}
                  <h3 className="mt-1 font-bold leading-snug">{p.name}</h3>
                </div>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">{p.description}</p>
              <a {...ext} href={p.url} className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold ring-1 ring-white/15 transition group-hover:bg-white group-hover:text-[#0b0820]" aria-label={`${linkLabel(p.url, p.comingSoon)}: ${p.name} (tab mới)`}>
                {linkLabel(p.url, p.comingSoon)} <ArrowIcon />
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function Channels({ content }: { content: SiteContent }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <SectionTitle id="kenh" title="Kênh video" subtitle="Theo dõi để không bỏ lỡ video mới." />
      <ul className="mt-6 grid gap-4 sm:grid-cols-2" data-testid="channels">
        {content.channels.map((c, i) => {
          const g = CHANNEL_GRADIENTS[i % CHANNEL_GRADIENTS.length]
          return (
            <li key={i} className={`overflow-hidden rounded-2xl bg-gradient-to-br ${g} p-[1px] transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-fuchsia-900/40`}>
              <div className="flex h-full flex-col gap-4 rounded-2xl bg-[#120c2b]/85 p-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${g} text-2xl`} aria-hidden="true">
                    {c.icon}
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
          )
        })}
      </ul>
    </section>
  )
}

function Follow({ content }: { content: SiteContent }) {
  const items = [
    { label: 'TikTok', value: content.tiktok.handle, url: content.tiktok.url, icon: <MusicIcon /> },
    { label: 'Email', value: content.email, url: `mailto:${content.email}`, icon: <MailIcon /> },
  ]
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <SectionTitle id="lien-he" title="Theo dõi & liên hệ" subtitle="Góp ý, báo lỗi hay ý tưởng mới — luôn chào đón!" />
      <ul className="mt-6 grid gap-3 sm:grid-cols-2" data-testid="contacts">
        {items.map((c) => (
          <li key={c.label}>
            <a {...ext} href={c.url} className="flex items-center gap-3 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-white/[0.08]">
              <span className="brand-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">{c.icon}</span>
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

export default function Home({ content }: { content: SiteContent }) {
  return (
    <>
      <Header />
      <main>
        <Hero content={content} />
        <Projects content={content} />
        <Channels content={content} />
        <Follow content={content} />
      </main>
      <Footer email={content.email} />
    </>
  )
}
