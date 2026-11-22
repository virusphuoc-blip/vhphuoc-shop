import { lazy, Suspense } from 'react'
import Home from './pages/Home'
import { useContent } from './lib/useContent'
import { useIsAdminRoute } from './lib/useHashRoute'

const Admin = lazy(() => import('./pages/Admin'))

export default function App() {
  const content = useContent()
  const adminRoute = useIsAdminRoute()
  if (adminRoute) {
    return (
      <Suspense fallback={<p className="p-8 text-center text-white/60">Đang tải…</p>}>
        <Admin />
      </Suspense>
    )
  }
  return <Home content={content} />
}
