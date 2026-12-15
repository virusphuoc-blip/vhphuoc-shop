export const TAGS = ['Học tập', 'Trò chơi', 'Công cụ', 'Du lịch'] as const
export type Tag = (typeof TAGS)[number]

export interface Project {
  id: string
  name: string
  description: string
  url: string
  tag: Tag
  icon: string
  isNew?: boolean
  comingSoon?: boolean
}

export interface Channel {
  name: string
  description: string
  handle: string
  url: string
  icon: string
}

export interface SiteContent {
  hero: { title: string; subtitle: string }
  projects: Project[]
  channels: Channel[]
  tiktok: { handle: string; url: string }
  email: string
}

export const TAG_STYLES: Record<Tag, string> = {
  'Học tập': 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/30',
  'Trò chơi': 'bg-pink-400/15 text-pink-300 ring-pink-400/30',
  'Công cụ': 'bg-sky-400/15 text-sky-300 ring-sky-400/30',
  'Du lịch': 'bg-amber-400/15 text-amber-300 ring-amber-400/30',
}

export const TAG_GRADIENTS: Record<Tag, string> = {
  'Học tập': 'from-emerald-400 to-teal-600',
  'Trò chơi': 'from-pink-400 to-rose-600',
  'Công cụ': 'from-sky-400 to-indigo-600',
  'Du lịch': 'from-amber-400 to-orange-600',
}

export const CHANNEL_GRADIENTS = [
  'from-pink-500 via-rose-500 to-orange-400',
  'from-indigo-500 via-violet-500 to-fuchsia-500',
]

export const MAX_PROJECTS = 60

export const DEFAULT_CONTENT: SiteContent = {
  hero: {
    title: 'VHP Media',
    subtitle: 'Ngôi nhà chung của các ứng dụng, trò chơi và kênh video miễn phí của VH Phước.',
  },
  projects: [
    {
      id: 'loc-ninh-city',
      name: 'Lộc Ninh City',
      description: 'Dạo phố, lái xe, mua đất và xây nhà trong thế giới 3D mô phỏng thị trấn Lộc Ninh.',
      url: 'https://locninhcity.io.vn/',
      tag: 'Trò chơi',
      icon: '🏡',
    },
    {
      id: 'sg-city',
      name: 'SG City',
      description: 'Cầm lái và khám phá những con đường Sài Gòn trong trò chơi lái xe 3D.',
      url: 'https://sgcity.vhphuoc.io.vn/',
      tag: 'Trò chơi',
      icon: '🌆',
    },
    {
      id: 'vhp-shop',
      name: 'VHP Shop — Tạo Web Bán Hàng',
      description:
        'Tự tạo cửa hàng online của riêng bạn với 32 mẫu đẹp, đăng sản phẩm, nhận đơn qua Zalo. Gói Thường miễn phí.',
      url: 'https://shop.vhphuoc.io.vn',
      tag: 'Công cụ',
      icon: '🛍️',
      isNew: true,
    },
    {
      id: 'thu-chi-easy',
      name: 'Thu Chi Easy',
      description: 'Ghi lại thu chi, quản lý nhiều ví và theo dõi ngân sách, tiết kiệm trên nhiều thiết bị.',
      url: 'https://thuchieasy.vhphuoc.io.vn/',
      tag: 'Công cụ',
      icon: '💰',
    },
    {
      id: 'vhp-scanner',
      name: 'VHPScanner',
      description: 'Quét tài liệu, nhận dạng văn bản và quản lý tệp PDF.',
      url: 'https://scanner.vhphuoc.io.vn/',
      tag: 'Công cụ',
      icon: '📄',
    },
    {
      id: '2hand',
      name: '2Hand — Chợ Đồ Cũ & Mới',
      description:
        'Mua bán đồ cũ và đồ mới toàn quốc, đăng tin miễn phí, tin được quản trị duyệt trước khi hiển thị.',
      url: 'https://2hand.vhphuoc.io.vn',
      tag: 'Công cụ',
      icon: '♻️',
      isNew: true,
    },
    {
      id: 'vhp-chat',
      name: 'VHP Chat — Nhắn Tin & Họp Nhóm',
      description: 'Nhắn tin, gọi thoại/video 1-1 và họp nhóm trực tuyến miễn phí, không cần cài app.',
      url: 'https://chat.vhphuoc.io.vn',
      tag: 'Công cụ',
      icon: '💬',
      isNew: true,
    },
    {
      id: 'gau-truc-xanh',
      name: 'Gấu Trúc Xanh — Học Ngoại Ngữ',
      description:
        'GreenPanda: học miễn phí tiếng Trung (HSK 1–9), Anh, Hàn, Nhật, Thái cho người Việt, thi thử HSK và TOEIC, học vui như chơi game.',
      url: 'https://greenpanda.vhphuoc.io.vn',
      tag: 'Học tập',
      icon: '🐼',
    },
    {
      id: 'thiep-online',
      name: 'Thiệp Online — Tạo Thiệp Mời',
      description: 'Tạo thiệp cưới, thiệp mời online miễn phí với 50 mẫu: đếm ngược, chỉ đường, mã QR, khách xác nhận tham dự.',
      url: 'https://thiepmoi.vhphuoc.io.vn',
      tag: 'Công cụ',
      icon: '💌',
      isNew: true,
    },
    {
      id: 'on-thi-pnt',
      name: 'Ôn Thi Bảo Hiểm Phi Nhân Thọ',
      description: '953 câu hỏi, 15 đề thi thử có giờ, ôn theo chủ đề, flashcard và mẹo nhớ cho kỳ thi chứng chỉ đại lý bảo hiểm phi nhân thọ.',
      url: 'https://pnt.vhphuoc.io.vn',
      tag: 'Học tập',
      icon: '📝',
      isNew: true,
    },
    {
      id: 'tao-ma-qr',
      name: 'Tạo Mã QR Miễn Phí',
      description: 'Tạo mã VietQR chuyển khoản ngân hàng miễn phí, thẻ QR đẹp, danh thiếp có mã QR.',
      url: 'https://qr.vhphuoc.io.vn',
      tag: 'Công cụ',
      icon: '🔳',
    },
    {
      id: 'tro-choi',
      name: 'Trò chơi — Gấu Trúc Xanh',
      description: 'Tô màu cho bé, tượng 3D, cờ tướng, cờ vua, Rubik 3D, ghép hình. Miễn phí cho trẻ em.',
      url: 'https://game.vhphuoc.shop',
      tag: 'Trò chơi',
      icon: '🎨',
    },
    {
      id: 'gia-pha',
      name: 'Gia Phả Thông Minh',
      description: 'Lưu trữ cây gia phả, tra cứu cách xưng hô họ hàng, dòng thời gian, xuất Excel/PDF/PNG.',
      url: 'https://smart-family-tree-gray.vercel.app',
      tag: 'Công cụ',
      icon: '🌳',
    },
    {
      id: 'du-lich-trung-quoc',
      name: 'Du Lịch Trung Quốc',
      description: 'Cẩm nang ~40 điểm đến Trung Quốc cho người Việt, tính khoảng cách, lập lịch trình, đổi tiền tệ.',
      url: 'https://du-lich-trung-quoc.vercel.app',
      tag: 'Du lịch',
      icon: '🏯',
    },
    {
      id: 'am-thanh-12-con-giap',
      name: 'Bảng Âm Thanh 12 Con Giáp',
      description: 'Chạm vào con vật để nghe tiếng kêu thật — giúp bé học 12 con giáp.',
      url: 'https://virusphuoc-blip.github.io/bang-am-thanh-12-con-giap/',
      tag: 'Trò chơi',
      icon: '🐯',
    },
    {
      id: 'storycut',
      name: 'Storycut',
      description: 'Công cụ ghép video trên máy tính: dòng thời gian, phụ đề, logo, xuất 1080p.',
      url: 'https://github.com/virusphuoc-blip/storycut',
      tag: 'Công cụ',
      icon: '🎬',
    },
    {
      id: 'phong-hop-vhp',
      name: 'Phòng Họp VHP',
      description: 'Phòng họp nhóm trực tuyến của VHP, đang được xây dựng.',
      url: 'https://team.vhphuoc.io.vn',
      tag: 'Công cụ',
      icon: '🎥',
      comingSoon: true,
    },
  ],
  channels: [
    {
      name: 'VH Phước',
      description: 'Video và bài hát cho bé.',
      handle: '@vhphuocmedia',
      url: 'https://www.youtube.com/@vhphuocmedia',
      icon: '🎵',
    },
    {
      name: 'VHP Media',
      description: 'Trò chơi và tin tức nhanh.',
      handle: '@phuocvh2555',
      url: 'https://www.youtube.com/@phuocvh2555',
      icon: '🎮',
    },
  ],
  tiktok: { handle: '@vhphuocln', url: 'https://www.tiktok.com/@vhphuocln' },
  email: 'lienhe@vhphuoc.io.vn',
}

export function isSafeUrl(url: string): boolean {
  try {
    const u = new URL(url)
    return u.protocol === 'https:' || u.protocol === 'http:'
  } catch {
    return false
  }
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

/** Button label: code-hosting downloads get "Xem / Tải về", everything else "Mở ứng dụng". */
export function linkLabel(link: string, comingSoon?: boolean): string {
  if (comingSoon) return 'Xem trước'
  try {
    return new URL(link).hostname === 'github.com' ? 'Xem / Tải về' : 'Mở ứng dụng'
  } catch {
    return 'Mở ứng dụng'
  }
}

function str(v: unknown, fallback: string, max = 500): string {
  return typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : fallback
}

function url(v: unknown, fallback: string): string {
  return typeof v === 'string' && isSafeUrl(v.trim()) ? v.trim() : fallback
}

function isTag(v: unknown): v is Tag {
  return typeof v === 'string' && (TAGS as readonly string[]).includes(v)
}

export function newId(): string {
  return Math.random().toString(36).slice(2, 10)
}

/** Validate untrusted (Firestore) data; anything malformed falls back to defaults. */
export function normalizeContent(raw: unknown): SiteContent {
  const d = DEFAULT_CONTENT
  if (!raw || typeof raw !== 'object') return d
  const r = raw as Record<string, unknown>
  const hero = (r.hero ?? {}) as Record<string, unknown>
  const tiktok = (r.tiktok ?? {}) as Record<string, unknown>

  const projects = Array.isArray(r.projects)
    ? r.projects
        .filter((p): p is Record<string, unknown> => !!p && typeof p === 'object')
        .map((p) => ({
          id: str(p.id, newId(), 40),
          name: str(p.name, '', 120),
          description: str(p.description, '', 400),
          url: url(p.url, ''),
          tag: isTag(p.tag) ? p.tag : 'Công cụ',
          icon: str(p.icon, '✨', 8),
          ...(p.isNew === true ? { isNew: true } : {}),
          ...(p.comingSoon === true ? { comingSoon: true } : {}),
        }))
        .filter((p) => p.name && p.url)
        .slice(0, MAX_PROJECTS)
    : d.projects

  // Upgrade the original cached or Firestore catalog without replacing custom entries.
  const additions = new Set(['loc-ninh-city', 'sg-city', 'thu-chi-easy', 'vhp-scanner'])
  const original = d.projects.filter(p => !additions.has(p.id))
  if (projects.length === original.length && original.every(old => projects.some(p => p.id === old.id))) {
    projects.unshift(...d.projects.filter(p => additions.has(p.id)))
  }

  const channels = d.channels.map((dc, i) => {
    const c = (Array.isArray(r.channels) ? r.channels[i] : null) as Record<string, unknown> | null
    if (!c || typeof c !== 'object') return dc
    return {
      name: str(c.name, dc.name, 80),
      description: str(c.description, dc.description, 200),
      handle: str(c.handle, dc.handle, 80),
      url: url(c.url, dc.url),
      icon: str(c.icon, dc.icon, 8),
    }
  })

  return {
    hero: { title: str(hero.title, d.hero.title, 80), subtitle: str(hero.subtitle, d.hero.subtitle, 300) },
    projects: projects.length ? projects : d.projects,
    channels,
    tiktok: { handle: str(tiktok.handle, d.tiktok.handle, 80), url: url(tiktok.url, d.tiktok.url) },
    email: typeof r.email === 'string' && isEmail(r.email.trim()) ? r.email.trim() : d.email,
  }
}

/** Lowercase, strip Vietnamese diacritics for forgiving search. */
export function fold(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase()
}
