export type Tag = 'Học tập' | 'Trò chơi' | 'Công cụ' | 'Du lịch'

export interface Project {
  name: string
  description: string
  url: string
  tag: Tag
  emoji: string
  gradient: string
}

export interface Channel {
  name: string
  description: string
  url: string
  handle: string
  emoji: string
  gradient: string
}

export interface Contact {
  label: string
  value: string
  url: string
  icon: 'tiktok' | 'github' | 'mail'
}

export const TAG_STYLES: Record<Tag, string> = {
  'Học tập': 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/30',
  'Trò chơi': 'bg-pink-400/15 text-pink-300 ring-pink-400/30',
  'Công cụ': 'bg-sky-400/15 text-sky-300 ring-sky-400/30',
  'Du lịch': 'bg-amber-400/15 text-amber-300 ring-amber-400/30',
}

export const PROJECTS: Project[] = [
  {
    name: 'Gấu Trúc Xanh — Học Ngoại Ngữ',
    description:
      'Học tiếng Trung HSK 1–9 và tiếng Anh miễn phí cho người Việt, thi thử HSK và TOEIC, trò chơi, kết bạn học cùng.',
    url: 'https://greenpandavn.github.io/',
    tag: 'Học tập',
    emoji: '🐼',
    gradient: 'from-emerald-400 to-teal-600',
  },
  {
    name: 'Trò chơi — Gấu Trúc Xanh',
    description:
      'Tô màu cho bé, tượng 3D, cờ tướng, cờ vua, Rubik 3D, ghép hình. Miễn phí cho trẻ em.',
    url: 'https://game.vhphuoc.shop',
    tag: 'Trò chơi',
    emoji: '🎨',
    gradient: 'from-pink-400 to-rose-600',
  },
  {
    name: 'Tạo Mã QR Miễn Phí',
    description:
      'Tạo mã VietQR chuyển khoản ngân hàng miễn phí, thẻ QR đẹp, danh thiếp có mã QR.',
    url: 'https://qr.vhphuoc.shop',
    tag: 'Công cụ',
    emoji: '🔳',
    gradient: 'from-sky-400 to-indigo-600',
  },
  {
    name: 'Gia Phả Thông Minh',
    description:
      'Lưu trữ cây gia phả, tra cứu cách xưng hô họ hàng, dòng thời gian, xuất Excel/PDF/PNG.',
    url: 'https://smart-family-tree-gray.vercel.app',
    tag: 'Công cụ',
    emoji: '🌳',
    gradient: 'from-lime-400 to-green-600',
  },
  {
    name: 'Bảng Âm Thanh 12 Con Giáp',
    description:
      'Chạm vào con vật để nghe tiếng kêu thật — giúp bé học 12 con giáp.',
    url: 'https://virusphuoc-blip.github.io/bang-am-thanh-12-con-giap/',
    tag: 'Trò chơi',
    emoji: '🐯',
    gradient: 'from-orange-400 to-red-600',
  },
  {
    name: 'Du Lịch Trung Quốc',
    description:
      'Cẩm nang ~40 điểm đến Trung Quốc cho người Việt, tính khoảng cách, lập lịch trình, đổi tiền tệ.',
    url: 'https://du-lich-trung-quoc.vercel.app',
    tag: 'Du lịch',
    emoji: '🏯',
    gradient: 'from-red-400 to-amber-600',
  },
  {
    name: 'Khám Phá Lộc Ninh 3D',
    description: 'Bản đồ 3D tương tác các điểm đến ở Lộc Ninh.',
    url: 'https://kham-pha-loc-ninh-3d.vercel.app',
    tag: 'Du lịch',
    emoji: '🗺️',
    gradient: 'from-cyan-400 to-blue-600',
  },
  {
    name: 'Storycut',
    description:
      'Công cụ ghép video trên máy tính: dòng thời gian, phụ đề, logo, xuất 1080p.',
    url: 'https://github.com/virusphuoc-blip/storycut',
    tag: 'Công cụ',
    emoji: '🎬',
    gradient: 'from-violet-400 to-fuchsia-600',
  },
]

export const CHANNELS: Channel[] = [
  {
    name: 'VH Phước',
    description: 'Video và bài hát cho bé.',
    url: 'https://www.youtube.com/@vhphuocmedia',
    handle: '@vhphuocmedia',
    emoji: '🎵',
    gradient: 'from-pink-500 via-rose-500 to-orange-400',
  },
  {
    name: 'VHP Media',
    description: 'Trò chơi và tin tức nhanh.',
    url: 'https://www.youtube.com/@phuocvh2555',
    handle: '@phuocvh2555',
    emoji: '🎮',
    gradient: 'from-indigo-500 via-violet-500 to-fuchsia-500',
  },
]

export const EMAIL = 'huuphuocln@gmail.com'

export const CONTACTS: Contact[] = [
  { label: 'TikTok', value: '@vhphuocln', url: 'https://www.tiktok.com/@vhphuocln', icon: 'tiktok' },
  { label: 'GitHub', value: '@virusphuoc-blip', url: 'https://github.com/virusphuoc-blip', icon: 'github' },
  { label: 'Email', value: EMAIL, url: `mailto:${EMAIL}`, icon: 'mail' },
]
