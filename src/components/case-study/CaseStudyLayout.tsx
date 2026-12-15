import { Link } from 'react-router-dom'
import { caseStudyLabels } from '../../content/caseStudyLabels'
import { projectCardId, type Project } from '../../content/projects'
import { SectionHeading } from '../SectionHeading'
import { BlockView } from './Blocks'
import { FigureRow } from './FigureRow'
import { NextProject } from './NextProject'
import { StatRow } from './StatRow'
import './CaseStudyLayout.css'

type CaseStudyLayoutProps = {
  project: Project
}

/**
 * The whole case study page, top to bottom:
 * intro, At a glance + stats, In short + Jump to, the sections, then the Next project link.
 */
export function CaseStudyLayout({ project }: CaseStudyLayoutProps) {
  const study = project.caseStudy
  return (
    <>
      <section
        className={study.narrowIntro ? 'case-intro case-intro--narrow' : 'case-intro'}
        aria-labelledby="case-title"
      >
        {/* Back to the home page, scrolled to this project's card. */}
        <Link to={`/#${projectCardId(project.slug)}`} className="mono case-intro__back tap-area">
          {caseStudyLabels.backToWork}
        </Link>
        <p className="mono case-intro__eyebrow">
          {project.name} <span className="case-intro__company">/ {project.company}</span>
        </p>
        <h1 id="case-title" className="case-intro__title">
          {study.title}
        </h1>
        <p className="case-intro__text">{study.intro}</p>
        <FigureRow figures={study.heroFigures} eager />
      </section>

      <section className="case-glance" aria-label={caseStudyLabels.atAGlance}>
        <dl className="case-glance__facts">
          {study.atAGlance.map((fact) => (
            <div key={fact.label} className="case-glance__fact">
              <dt className="mono">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <StatRow stats={study.stats} minWidth={study.statMinWidth} className="case-glance__stats" />
      </section>

      <section className="case-summary" aria-label="Summary">
        <div className="case-summary__short">
          <p className="mono case-summary__label">{caseStudyLabels.inShort}</p>
          {study.inShort.map((item) => (
            <p key={item.lead} className="case-summary__item">
              <span className="case-summary__lead">{item.lead}</span> {item.text}
            </p>
          ))}
        </div>
        <nav className="case-summary__jump" aria-label={caseStudyLabels.jumpToNav}>
          <p className="mono case-summary__label">{caseStudyLabels.jumpTo}</p>
          <ul className="case-summary__links">
            {/* Sections without a navLabel are left out of Jump to. */}
            {study.sections
              .filter((section) => section.navLabel)
              .map((section) => (
                <li key={section.id}>
                  <Link to={`#${section.id}`} className="mono case-summary__link tap-area">
                    {section.navLabel}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </section>

      <div className="case-sections">
        {study.sections.map((section) => (
          <section key={section.id} id={section.id} className="case-section" aria-labelledby={`${section.id}-title`}>
            <SectionHeading id={`${section.id}-title`} label={section.label} title={section.title} variant="case-study" />
            {section.blocks.map((block, index) => (
              <BlockView key={index} block={block} />
            ))}
          </section>
        ))}
      </div>

      <NextProject current={project} />
    </>
  )
}
