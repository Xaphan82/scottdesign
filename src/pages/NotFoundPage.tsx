import { Link } from 'react-router-dom'
import { notFound } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'
import './NotFoundPage.css'

/** Shown for any URL that isn't a real page (and for unknown /work/... slugs). */
export function NotFoundPage() {
  usePageMeta(notFound.pageTitle, notFound.title, { noIndex: true })

  return (
    <section className="not-found">
      <p className="mono not-found__label">{notFound.label}</p>
      <h1 className="not-found__title">{notFound.title}</h1>
      <p className="not-found__body">{notFound.body}</p>
      <Link to="/" className="text-link">
        {notFound.backHome}
      </Link>
    </section>
  )
}
