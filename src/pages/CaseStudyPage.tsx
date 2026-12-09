import { Link, useParams } from 'react-router-dom'
import { getProject, projectCardId } from '../content/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { NotFoundPage } from './NotFoundPage'
import './placeholder.css'

/**
 * One route, /work/:slug, serves all four case studies. The slug in the URL picks the project.
 * TEMPORARY (phase 1): phase 3 builds the real case study layout.
 */
export function CaseStudyPage() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) return <NotFoundPage />
  return <CaseStudyPlaceholder name={project.name} slug={project.slug} summary={project.card.headline} />
}

// A separate component so usePageMeta is never called conditionally (a React rule for hooks).
function CaseStudyPlaceholder({ name, slug, summary }: { name: string; slug: string; summary: string }) {
  usePageMeta(`${name} case study · Scott Andersen`, summary)

  return (
    <div className="placeholder">
      <Link to={`/#${projectCardId(slug)}`}>← All work</Link>
      <h1>{name}</h1>
      <p>Placeholder for phase 3.</p>
    </div>
  )
}
