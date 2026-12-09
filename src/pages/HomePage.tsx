import { Link } from 'react-router-dom'
import { anchors } from '../content/site'
import { projectCardId, projectPath, projects } from '../content/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import './placeholder.css'

/**
 * TEMPORARY (phase 1): a bare page so routing and header links can be tested.
 * Phase 2 replaces this with the real home page from 01-home-desktop / 02-home-mobile.
 */
export function HomePage() {
  usePageMeta(
    'Scott Andersen · Senior product designer',
    'Experienced creating enterprise, B2B and AI-powered products at Starbucks, Microsoft and FINRA.',
  )

  return (
    <div className="placeholder">
      <h1>Home page</h1>
      <p>Placeholder for phase 2. The links below test routing and scrolling.</p>

      <section id={anchors.selectedWork} className="placeholder__section">
        <p className="mono placeholder__label">#{anchors.selectedWork}</p>
        {projects.map((project, index) => (
          <article key={project.slug} id={projectCardId(project.slug)} className="placeholder__card">
            <h2>
              {String(index + 1).padStart(2, '0')} {project.name} / {project.company}
            </h2>
            <Link to={projectPath(project.slug)}>Open case study</Link>
          </article>
        ))}
      </section>

      <section id={anchors.about} className="placeholder__section">
        <p className="mono placeholder__label">#{anchors.about}</p>
      </section>
    </div>
  )
}
