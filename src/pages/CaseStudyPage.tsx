import { useParams } from 'react-router-dom'
import { CaseStudyLayout } from '../components/case-study/CaseStudyLayout'
import { caseStudyMeta } from '../content/pageMeta'
import { getProject, type Project } from '../content/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { NotFoundPage } from './NotFoundPage'

/**
 * One route, /work/:slug, serves all four case studies. The slug in the URL picks the project,
 * and its content comes from that project's file in src/content/projects.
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
  const meta = caseStudyMeta(project)
  usePageMeta(meta.title, meta.description)
  return <CaseStudyLayout project={project} />
}
