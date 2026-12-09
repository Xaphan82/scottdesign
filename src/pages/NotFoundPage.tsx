import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import './NotFoundPage.css'

/** Shown for any URL that isn't a real page (and for unknown /work/... slugs). */
export function NotFoundPage() {
  usePageMeta('Page not found · Scott Andersen', 'This page doesn’t exist.', { noIndex: true })

  return (
    <section className="not-found">
      <p className="mono not-found__label">// 404</p>
      <h1 className="not-found__title">This page doesn’t exist.</h1>
      <p className="not-found__body">The link may be old, or the address may have a typo.</p>
      <Link to="/" className="text-link">
        ← Back to home
      </Link>
    </section>
  )
}
