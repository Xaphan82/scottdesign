import { about, type Era, type Milestone } from '../../content/home'
import { anchors } from '../../content/site'
import { SectionHeading } from '../SectionHeading'
import './AboutSection.css'

/** "From developer to designer": a short bio and a career timeline. */
export function AboutSection() {
  return (
    <section id={anchors.about} className="home-section about" aria-labelledby="about-title">
      <SectionHeading id="about-title" label={about.label} title={about.title} />

      <div className="about__text">
        <p className="about__lead">{about.lead}</p>
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph} className="about__paragraph">
            {paragraph}
          </p>
        ))}
      </div>

      {/* The timeline is laid out so differently on desktop (one row) and phones (two vertical
          lists) that it's simpler to have two versions. CSS shows only one, and screen readers
          skip the hidden one. */}
      <TimelineRow />
      <TimelineLists />
    </section>
  )
}

/** The dot for a milestone: a ring, or a filled dot for the current role. */
function Dot({ era, current }: { era: Era; current: boolean }) {
  return <span aria-hidden="true" className={`timeline-dot timeline-dot--${era}${current ? ' timeline-dot--current' : ''}`} />
}

function isCurrent(milestone: Milestone) {
  return milestone === about.timeline[about.timeline.length - 1]
}

/** Desktop: seven columns in one row, scrolls sideways if the window is narrow. */
function TimelineRow() {
  const engineerCount = about.timeline.filter((m) => m.era === 'engineer').length

  return (
    <div className="timeline-row">
      <div className="timeline-row__inner">
        <div className="timeline-row__eras">
          {/* Each era label spans as many columns as it has milestones. */}
          <p className="mono timeline-row__era timeline-row__era--engineer" style={{ gridColumn: `1 / ${engineerCount + 1}` }}>
            {about.eras.engineer}
          </p>
          <p className="mono timeline-row__era timeline-row__era--designer" style={{ gridColumn: `${engineerCount + 1} / -1` }}>
            {about.eras.designer}
          </p>
        </div>
        <ol className="timeline-row__list">
          {about.timeline.map((milestone) => (
            <li key={milestone.years + milestone.title} className="timeline-row__item">
              <div className="timeline-row__dot">
                <Dot era={milestone.era} current={isCurrent(milestone)} />
              </div>
              <MilestoneText milestone={milestone} />
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

/** Phones: one vertical list per era, with a thin line joining the dots. */
function TimelineLists() {
  const eras: Era[] = ['engineer', 'designer']

  return (
    <div className="timeline-lists">
      {eras.map((era) => (
        <div key={era} className="timeline-lists__group">
          <p className={`mono timeline-lists__era timeline-lists__era--${era}`}>{about.eras[era]}</p>
          <ol className="timeline-lists__list">
            {about.timeline
              .filter((milestone) => milestone.era === era)
              .map((milestone) => (
                <li key={milestone.years + milestone.title} className="timeline-lists__item">
                  <div className="timeline-lists__rail">
                    <Dot era={milestone.era} current={isCurrent(milestone)} />
                    <span className="timeline-lists__line" aria-hidden="true" />
                  </div>
                  <MilestoneText milestone={milestone} />
                </li>
              ))}
          </ol>
        </div>
      ))}
    </div>
  )
}

function MilestoneText({ milestone }: { milestone: Milestone }) {
  return (
    <div className="milestone">
      <p className={`mono milestone__years milestone__years--${milestone.era}`}>{milestone.years}</p>
      <p className="milestone__title">{milestone.title}</p>
      <p className="milestone__place">{milestone.place}</p>
    </div>
  )
}
