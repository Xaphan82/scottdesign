/*
 * The four projects, in the order they appear everywhere on the site:
 * home cards, numbering and the "Next project" links. To reorder them, reorder this list.
 *
 * Each project's text (home card, "Next" teaser and case study) is in its own file here.
 */
import type { Project } from '../projectTypes.ts'
import { eaglePrep } from './eagle-prep.ts'
import { partnerHub } from './partner-hub.ts'
import { playbuilder } from './playbuilder.ts'
import { storeResources } from './store-resources.ts'

// Lets other files keep importing these types from 'content/projects'.
export type { ImageInfo, Project, ProjectCard, QuickLook } from '../projectTypes.ts'

export const projects: readonly Project[] = [storeResources, playbuilder, partnerHub, eaglePrep]

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

/** The project after this one, wrapping from the last back to the first. */
export function nextProject(project: Project): Project {
  return projects[(projects.indexOf(project) + 1) % projects.length]
}

/** Two-digit number shown before the project name: 01, 02, ... */
export function projectNumber(project: Project): string {
  return String(projects.indexOf(project) + 1).padStart(2, '0')
}

/** Path of a case study page. */
export function projectPath(slug: string): string {
  return `/work/${slug}`
}

/** Id of a project's card on the home page; "← All work" scrolls back to it. */
export function projectCardId(slug: string): string {
  return `work-${slug}`
}
