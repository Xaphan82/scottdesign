import { useParams } from 'react-router-dom'
import { CaseStudyLayout } from '../components/case-study/CaseStudyLayout'
import type { CaseStudy } from '../content/caseStudyTypes'
import { caseStudies } from '../content/case-studies'
import { caseStudyMeta } from '../content/pageMeta'
import { getProject, type Project } from '../content/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { NotFoundPage } from './NotFoundPage'

/**
 * One route, /work/:slug, serves all four case studies. The slug in the URL picks the project,
 * and its content comes from src/content/case-studies.
 */
export function CaseStudyPage() {
  const { slug } = useParams()
  const project = getProject(slug)
  const study = project && caseStudies[project.slug]

  if (!project || !study) return <NotFoundPage />
  // `key` makes React start fresh when going from one case study straight to another.
  return <CaseStudyContent key={project.slug} project={project} study={study} />
}

// A separate component so usePageMeta is never called conditionally (a React rule for hooks).
function CaseStudyContent({ project, study }: { project: Project; study: CaseStudy }) {
  const meta = caseStudyMeta(project)
  usePageMeta(meta.title, meta.description)
  return <CaseStudyLayout project={project} study={study} />
}
