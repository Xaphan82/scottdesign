import { Link } from 'react-router-dom'
import { cardLabels } from '../../content/home'
import { projectCardId, projectNumber, projectPath, type ImageInfo, type Project } from '../../content/projects'
import { PrimaryButtonLink, SecondaryButton } from '../Button'
import './ProjectCard.css'

type ProjectCardProps = {
  project: Project
  /** Whether this card's Quick look panel is open. The home page decides, so only one is open at a time. */
  quickLookOpen: boolean
  onToggleQuickLook: () => void
}

/** One project on the home page: summary, big stat, links to the case study and a Quick look panel. */
export function ProjectCard({ project, quickLookOpen, onToggleQuickLook }: ProjectCardProps) {
  const { card } = project
  const path = projectPath(project.slug)
  const panelId = `quick-look-${project.slug}`

  return (
    <article id={projectCardId(project.slug)} className="project-card">
      <p className="project-card__name">
        <span className="mono project-card__number">{projectNumber(project)}</span>
        <span>
          {project.name} <span className="project-card__company">/ {project.company}</span>
        </span>
      </p>

      <Link to={path} aria-label={`${project.name} case study`} className={`project-card__image-link project-card__image-link--${card.imageStyle}`}>
        {/* When a project has a separate phone image, CSS shows one and hides the other.
            Hidden lazy images are never downloaded. */}
        <CardImage image={card.image} className={card.mobileImage ? 'project-card__image--desktop-only' : undefined} />
        {card.mobileImage && <CardImage image={card.mobileImage} className="project-card__image--mobile-only" />}
      </Link>

      <div className="project-card__body">
        <div className="project-card__stat-block">
          <p className="project-card__stat">{card.stat}</p>
          <p className="mono project-card__stat-label">{card.statLabel}</p>
        </div>

        <div className="project-card__content">
          <h3 className="project-card__headline">{card.headline}</h3>
          <dl className="project-card__facts">
            <div>
              <dt className="mono">{cardLabels.problem}</dt>
              <dd>{card.problem}</dd>
            </div>
            <div>
              <dt className="mono">{cardLabels.whatIDid}</dt>
              <dd>{card.whatIDid}</dd>
            </div>
            <div>
              <dt className="mono">{cardLabels.result}</dt>
              <dd>{card.result}</dd>
            </div>
          </dl>

          <p className="mono project-card__tricky-label">{cardLabels.trickyPart}</p>
          <p className="project-card__tricky">{card.trickyPart}</p>

          <div className="project-card__actions">
            <PrimaryButtonLink to={path}>{card.cta}</PrimaryButtonLink>
            <SecondaryButton onClick={onToggleQuickLook} expanded={quickLookOpen} controls={panelId}>
              {cardLabels.quickLook}
              {/* Screen readers hear which project, e.g. "Quick look: Store Resources"; the button looks the same. */}
              <span className="visually-hidden">: {project.name}</span>{' '}
              <span aria-hidden="true" className="project-card__toggle-sign">
                {quickLookOpen ? '−' : '+'}
              </span>
            </SecondaryButton>
          </div>
        </div>
      </div>

      {/* Always in the page (so aria-controls points at something), but hidden until opened. */}
      <div id={panelId} className="quick-look" hidden={!quickLookOpen}>
        <div className="quick-look__column quick-look__column--about">
          <p className="mono quick-look__label">{cardLabels.role}</p>
          <p className="quick-look__text quick-look__text--spaced">{card.quickLook.role}</p>
          <p className="mono quick-look__label">{cardLabels.teamAndTimeline}</p>
          <p className="quick-look__text">{card.quickLook.teamAndTimeline}</p>
        </div>

        <div className="quick-look__column quick-look__column--decision">
          <p className="mono quick-look__label">{cardLabels.keyDecision}</p>
          <p className="quick-look__text quick-look__decision">{card.quickLook.keyDecision}</p>
          <CardImage
            image={card.quickLook.beforeImage}
            className={`quick-look__before${card.quickLook.beforeImagePadded ? ' quick-look__before--padded' : ''}`}
          />
          <p className="mono quick-look__caption">{card.quickLook.beforeCaption}</p>
        </div>

        <div className="quick-look__column quick-look__column--highlight">
          <p className="mono quick-look__label">{card.quickLook.highlight.label}</p>
          <p className="quick-look__highlight">{card.quickLook.highlight.value}</p>
          <p className="mono quick-look__note">{card.quickLook.highlight.note}</p>
        </div>
      </div>
    </article>
  )
}

/** An <img> with its size set, so the page doesn't jump when it loads, and lazy loading. */
function CardImage({ image, className }: { image: ImageInfo; className?: string }) {
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}
