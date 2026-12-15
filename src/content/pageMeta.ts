/*
 * Title, description and share image for each page, in one place.
 *
 * Used twice:
 * - by the pages themselves (usePageMeta sets the browser tab title and description), and
 * - by the build (vite.config.ts), which writes them into each page's HTML file as
 *   link preview tags. LinkedIn, Slack and others read those tags without running
 *   JavaScript, so they have to be in the HTML file itself.
 *
 * The share images in public/og/ are pictures of each page's headline (1200×627, the size
 * LinkedIn uses). They're drawn from the site's text by `npm run share-images`
 * (scripts/share-images.ts): run it when preparing a release after headlines change.
 *
 * Imports end in .ts because the build config (Node) reads this file too.
 */
import { homeMeta } from './home.ts'
import { projects, type Project } from './projects/index.ts'

/** The live site's address. Link previews need full addresses, not paths. */
export const SITE_URL = 'https://scottdesign.info'

export type PageMeta = {
  /** Path on the site, e.g. /work/playbuilder */
  path: string
  title: string
  description: string
  /** Share image path, e.g. /og/playbuilder.png */
  image: string
  imageAlt: string
}

export const homePageMeta: PageMeta = {
  path: '/',
  title: homeMeta.title,
  description: homeMeta.description,
  image: '/og/home.png',
  imageAlt:
    'Scott Andersen, senior product designer: I am a human-centered designer that creates desirable, intuitive, and accessible experiences.',
}

export function caseStudyMeta(project: Project): PageMeta {
  return {
    path: `/work/${project.slug}`,
    title: `${project.name} case study · Scott Andersen`,
    description: project.card.headline,
    image: `/og/${project.slug}.png`,
    imageAlt: `${project.name} case study by Scott Andersen, with a screen from the project`,
  }
}

/** Every page that gets its own HTML file and share image, home first. */
export const allPageMeta: PageMeta[] = [homePageMeta, ...projects.map(caseStudyMeta)]
