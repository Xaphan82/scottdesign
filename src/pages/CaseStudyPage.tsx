import { Link, useParams } from 'react-router-dom'
import { CaseStudyLayout } from '../components/case-study/CaseStudyLayout'
import { caseStudies } from '../content/case-studies'
import { getProject, projectCardId, type Project } from '../content/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { NotFoundPage } from './NotFoundPage'
import './placeholder.css'

/**
 * One route, /work/:slug, serves all four case studies. The slug in the URL picks the project,
 * and its content comes from src/content/case-studies.
 */
export function CaseStudyPage() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) return <NotFoundPage />
  // `key` makes React start fresh when going from one case study straight to another.
  return <CaseStudyContent key={project.slug} project={project} />
}

// A separate component so usePageMeta is never called conditionally (a React rule for hooks).
function CaseStudyContent({ project }: { project: Project }) {
  usePageMeta(`${project.name} case study · Scott Andersen`, project.card.headline)
  const study = caseStudies[project.slug]

  if (study) return <CaseStudyLayout project={project} study={study} />

  // TEMPORARY: case studies not built yet (phase 4).
  return (
    <div className="placeholder">
      <Link to={`/#${projectCardId(project.slug)}`}>← All work</Link>
      <h1>{project.name}</h1>
      <p>Placeholder for phase 4.</p>
    </div>
  )
}
