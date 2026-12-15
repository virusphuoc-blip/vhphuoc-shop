import { VERSION } from '../version'

export default function Footer({ email }: { email: string }) {
  return (
    <footer className="mt-8 border-t border-white/10">
      <div className="mx-auto max-w-5xl px-4 py-8 text-center text-sm text-white/60">
        <p>© 2026 VH Phước. Mọi nội dung thuộc về VH Phước.</p>
        <p className="mt-1">
          Liên hệ:{' '}
          <a target="_blank" rel="noopener noreferrer" href={`mailto:${email}`} className="text-white/80 underline-offset-2 hover:underline">
            {email}
          </a>
        </p>
        <p className="mt-1 text-xs text-white/40">Phiên bản {VERSION}/12/26</p>
      </div>
    </footer>
  )
}
