import { Link } from 'react-router-dom'
import { caseStudyLabels } from '../../content/caseStudyLabels'
import { nextProject, projectPath, type Project } from '../../content/projects'
import './NextProject.css'

/** Big link at the bottom of a case study to the next one (the last wraps to the first). */
export function NextProject({ current }: { current: Project }) {
  const next = nextProject(current)

  return (
    <Link to={projectPath(next.slug)} className="next-project">
      <p className="mono next-project__label">{caseStudyLabels.next} — {next.name}</p>
      <p className="next-project__headline">
        {next.teaser.headline}{' '}
        <span className="next-project__arrow" aria-hidden="true">
          →
        </span>
      </p>
      <p className="mono next-project__tagline">{next.teaser.tagline}</p>
    </Link>
  )
}
