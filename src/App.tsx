import { Outlet, Route, Routes } from 'react-router-dom'
import { ScrollToHash } from './components/ScrollToHash'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

/** The frame every page shares: header, the page itself (<Outlet />) and footer. */
function SiteLayout() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollToHash />
      <SiteHeader />
      <main id="main" className="container" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}

/**
 * All routes. The table in CLAUDE.md lists which design each one follows.
 * "*" catches every other path and shows the 404 page.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="work/:slug" element={<CaseStudyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
