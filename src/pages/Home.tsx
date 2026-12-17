import { useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Globe2,
  Mail,
  Menu,
  Moon,
  Music2,
  Play,
  Search,
  Sun,
  X,
  Wallet,
  ScanText,
  Gamepad2,
  Wrench,
  GraduationCap,
  Compass,
  LayoutGrid,
} from 'lucide-react'
import { TAGS, fold, linkLabel, type Project, type SiteContent, type Tag } from '../lib/content'
import { VERSION } from '../version'
import '@fontsource-variable/manrope'
import './Home.css'

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const navigation = [
  ['top', 'Trang chủ'],
  ['du-an', 'Dự án'],
  ['dich-vu', 'Dịch vụ web'],
  ['kenh', 'Kênh video'],
  ['lien-he', 'Liên hệ'],
]
const featured = ['loc-ninh-city', 'sg-city', 'vhp-shop', 'thu-chi-easy', 'vhp-scanner', 'gau-truc-xanh']
const icons = {
  'Tất cả': LayoutGrid,
  'Trò chơi': Gamepad2,
  'Công cụ': Wrench,
  'Học tập': GraduationCap,
  'Du lịch': Compass,
}
function initialDark() {
  try {
    const theme = localStorage.getItem('vhp-theme')
    if (theme) return theme === 'dark'
  } catch {
    /* Private browsing */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function ProjectImage({ name }: { name: 'town' | 'sg' }) {
  return (
    <img
      src={`/${name}.webp`}
      srcSet={`/${name}-400.webp 400w, /${name}-640.webp 640w, /${name}.webp 900w`}
      sizes="(min-width: 1312px) 378px, (min-width: 880px) calc(30vw - 16px), (min-width: 640px) calc(45vw - 10px), 90vw"
      width="900"
      height="450"
      loading="lazy"
      decoding="async"
      alt=""
    />
  )
}

function ProjectCard({ p }: { p: Project }) {
  const index = featured.indexOf(p.id)
  const art = [
    <ProjectImage name="town" />,
    <ProjectImage name="sg" />,
    <img src="/store.svg" width="440" height="210" loading="lazy" alt="" />,
    <Wallet />,
    <ScanText />,
    <span>🐼</span>,
  ]
  return (
    <a {...ext} className={'project ' + (index >= 0 ? 'feature' : 'compact')} href={p.url}>
      {index >= 0 ? (
        <div className={'art a' + index} aria-hidden="true">
          {art[index]}
        </div>
      ) : (
        <span className="mini" aria-hidden="true">
          {p.icon}
        </span>
      )}
      <div className="details">
        <div className="labels">
          {p.tag}
          {p.comingSoon ? <b>Sắp ra mắt</b> : p.isNew && <b>Mới</b>}
        </div>
        <h3>{p.name}</h3>
        <p>{p.description}</p>
        <strong>
          {linkLabel(p.url, p.comingSoon)} <ArrowUpRight size={17} />
          <span className="sr-only"> (tab mới)</span>
        </strong>
      </div>
    </a>
  )
}
function Projects({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState<Tag | 'Tất cả'>('Tất cả')
  const term = fold(query.trim())
  const results = projects.filter(
    (p) =>
      (tag === 'Tất cả' || p.tag === tag) &&
      fold([p.name, p.description, p.tag, p.url].join(' ')).includes(term),
  )
  const picks = featured.flatMap((id) => results.filter((p) => p.id === id))
  const rest = results.filter((p) => !featured.includes(p.id))
  return (
    <section id="du-an" className="wrap block-space">
      <div className="heading">
        <h2>{term || tag !== 'Tất cả' ? 'Dự án' : 'Dự án nổi bật'}</h2>
        <label className="search">
          <Search size={19} />
          <input
            type="search"
            aria-label="Tìm dự án"
            placeholder="Tìm dự án..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button aria-label="Xóa tìm kiếm" onClick={() => setQuery('')}>
              <X size={18} />
            </button>
          )}
        </label>
      </div>
      <div className="filters">
        {(['Tất cả', ...TAGS] as const).map((t) => {
          const Icon = icons[t]
          return (
            <button key={t} aria-pressed={tag === t} onClick={() => setTag(tag === t ? 'Tất cả' : t)}>
              <Icon size={16} />
              {t}
              <span>{t === 'Tất cả' ? projects.length : projects.filter((p) => p.tag === t).length}</span>
            </button>
          )
        })}
      </div>
      <span aria-live="polite" className="sr-only">
        {results.length} dự án
      </span>
      {!results.length && (
        <p>
          Không tìm thấy dự án.{' '}
          <button
            className="reset"
            onClick={() => {
              setQuery('')
              setTag('Tất cả')
            }}
          >
            Xóa bộ lọc
          </button>
        </p>
      )}
      {picks.length > 0 && (
        <div className="cards">
          {picks.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </div>
      )}
      {!!rest.length && (
        <>
          {!!picks.length && <h2 className="more">Các dự án khác</h2>}
          <div className="cards">
            {rest.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default function Home({ content }: { content: SiteContent }) {
  const [dark, setDark] = useState(initialDark)
  const [open, setOpen] = useState(false)
  const { hero, projects, channels, tiktok, email } = content
  const [active, setActive] = useState(location.hash.slice(1) || 'top')
  function toggle() {
    setDark(!dark)
    try {
      localStorage.setItem('vhp-theme', dark ? 'light' : 'dark')
    } catch {
      /* Optional preference */
    }
  }
  return (
    <div
      className="home"
      id="top"
      data-dark={dark}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <a href="#main" className="skip">
        Đến nội dung chính
      </a>
      <header>
        <div className="wrap bar">
          <a
            className="brand"
            href="#top"
            onClick={() => {
              setOpen(false)
              setActive('top')
            }}
          >
            <img width="54" height="54" className="h-12 w-12 sm:h-[54px] sm:w-[54px]" src="/vh-phuoc.png" alt="" />
            VHP Media
          </a>
          <nav id="navigation" data-open={open} aria-label="Điều hướng chính">
            {navigation.map(([id, name]) => (
              <a
                key={id}
                aria-current={active === id ? 'location' : undefined}
                href={'#' + id}
                onClick={() => {
                  setOpen(false)
                  setActive(id)
                }}
              >
                {name}
              </a>
            ))}
          </nav>
          <button
            className="mode"
            onClick={toggle}
            aria-label={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <button
            className="menu"
            aria-controls="navigation"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main">
        <div className="hero">
          <div className="wrap">
            <div className="intro">
              <div className="kicker">
                <i />
                Hệ sinh thái số của VH Phước
              </div>
              <h1>
                {hero.title === 'VHP Media' ? (
                  <>
                    VHP <span>Media</span>
                  </>
                ) : (
                  hero.title
                )}
              </h1>
              <p>{hero.subtitle}</p>
              <div className="actions">
                <a className="primary" href="#du-an" onClick={() => setActive('du-an')}>
                  Khám phá dự án <ArrowDown size={18} />
                </a>
                <a className="secondary" href="#kenh" onClick={() => setActive('kenh')}>
                  <Play size={17} fill="currentColor" />
                  Kênh video
                </a>
              </div>
            </div>
          </div>
          <div className="scene" aria-hidden="true">
            <img
              src="/hero.webp"
              srcSet="/hero-480.webp 480w, /hero-800.webp 800w, /hero-1100.webp 1100w, /hero-1440.webp 1440w, /hero.webp 1920w"
              sizes="(min-width: 1700px) 1100px, (min-width: 880px) 62vw, 100vw"
              width="1920"
              height="960"
              fetchPriority="high"
              alt=""
            />
          </div>
        </div>
        <Projects projects={projects} />
        <section id="dich-vu" className="wrap service">
          <div>
            <Globe2 size={34} />
            <h2>Dịch vụ web riêng</h2>
            <p>
              <Check /> Miễn phí tên miền phụ (subdomain)
            </p>
            <p>
              <Check /> Sao lưu liên tục
            </p>
          </div>
          <div>
            <p>
              <b>20.000đ</b>/tháng
            </p>
            <p>
              hoặc <b>200.000đ</b>/năm
            </p>
          </div>
          <a
            className="secondary"
            href={'mailto:' + email + '?subject=' + encodeURIComponent('Tư vấn dịch vụ web riêng')}
          >
            Liên hệ tư vấn <Mail size={18} />
          </a>
        </section>
        <section id="kenh" className="wrap block-space">
          <h2>Kênh video</h2>
          <p>Theo dõi để không bỏ lỡ video mới.</p>
          <div className="cards channels">
            {channels.map((c) => (
              <a {...ext} key={c.url} href={c.url}>
                <Play fill="currentColor" />
                <h3>YouTube · {c.name}</h3>
                <p>{c.description}</p>
                <strong>
                  Đăng ký {c.handle} <ArrowUpRight size={17} />
                </strong>
              </a>
            ))}
            <a {...ext} href={tiktok.url}>
              <Music2 />
              <h3>TikTok</h3>
              <p>{tiktok.handle}</p>
              <strong>
                Theo dõi <ArrowUpRight size={17} />
              </strong>
            </a>
          </div>
        </section>
      </main>
      <footer id="lien-he">
        <div className="wrap">
          <div>
            © 2026 VH Phước. Mọi nội dung thuộc về VH Phước.<small>Phiên bản {VERSION}/12/26</small>
          </div>
          <a href={'mailto:' + email}>
            <Mail size={18} />
            {email}
          </a>
        </div>
      </footer>
    </div>
  )
}
