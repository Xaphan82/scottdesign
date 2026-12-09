import { useState } from 'react'
import { AboutSection } from '../components/home/AboutSection'
import { Hero } from '../components/home/Hero'
import { HowIWork } from '../components/home/HowIWork'
import { MoreProjects } from '../components/home/MoreProjects'
import { ProjectCard } from '../components/home/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'
import { selectedWork } from '../content/home'
import { homePageMeta } from '../content/pageMeta'
import { projects } from '../content/projects'
import { anchors } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'
import './HomePage.css'

/** The home page: designs 01-home-desktop and 02-home-mobile. */
export function HomePage() {
  usePageMeta(homePageMeta.title, homePageMeta.description)

  // Which project's Quick look panel is open (its slug), or null when none is.
  // Keeping this here, above the cards, is what makes "only one open at a time" work:
  // opening one card replaces the value, which closes the other.
  const [openQuickLook, setOpenQuickLook] = useState<string | null>(null)

  return (
    <div className="home">
      <Hero />
      <HowIWork />

      <section id={anchors.selectedWork} className="home-section selected-work" aria-labelledby="selected-work-title">
        <div className="selected-work__header">
          <SectionHeading id="selected-work-title" label={selectedWork.label} title={selectedWork.title} />
        </div>
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            quickLookOpen={openQuickLook === project.slug}
            onToggleQuickLook={() =>
              setOpenQuickLook((current) => (current === project.slug ? null : project.slug))
            }
          />
        ))}
      </section>

      <MoreProjects />
      <AboutSection />
    </div>
  )
}
