/*
 * The four case studies, in the order they appear everywhere on the site:
 * home cards, numbering and the "Next project" links.
 *
 * Phase 1 only needs the basics for routing. Later phases add the card and
 * case study copy here, so all project text stays in this one file.
 */

export type Project = {
  /** Used in the URL: /work/<slug>, and in the home card anchor: #work-<slug>. */
  slug: string
  name: string
  company: string
  /** Meta description for the case study page (the card headline from the home design). */
  summary: string
}

export const projects: readonly Project[] = [
  {
    slug: 'store-resources',
    name: 'Store Resources',
    company: 'Starbucks',
    summary: 'Cut $5M a year in licensing by redesigning a core store app.',
  },
  {
    slug: 'playbuilder',
    name: 'Playbuilder',
    company: 'Starbucks',
    summary: 'Transformed coffeehouse play calling with drag and drop simplicity.',
  },
  {
    slug: 'partner-hub',
    name: 'Partner Hub',
    company: 'Starbucks',
    summary: 'Rebuilt Starbucks’ intranet around top tasks for 90,000+ partners.',
  },
  {
    slug: 'eagle-prep',
    name: 'Eagle Prep',
    company: 'Digital Control Inc',
    summary: 'One guided workflow for building a device.',
  },
]

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

/** Path of a case study page. */
export function projectPath(slug: string): string {
  return `/work/${slug}`
}

/** Id of a project's card on the home page; "← All work" scrolls back to it. */
export function projectCardId(slug: string): string {
  return `work-${slug}`
}
