import { lazy, Suspense } from 'react'
import Home from './pages/Home'
import { useContent } from './lib/useContent'
import { useRoute } from './lib/useHashRoute'

const Admin = lazy(() => import('./pages/Admin'))
const ProjectMap = lazy(() => import('./pages/ProjectMap'))

export default function App() {
  const content = useContent()
  const route = useRoute()
  if (route !== 'home') {
    return (
      <Suspense fallback={<p className="p-8 text-center text-white/60">Đang tải…</p>}>
        {route === 'admin' ? <Admin /> : <ProjectMap content={content} />}
      </Suspense>
    )
  }
  return <Home content={content} />
}
