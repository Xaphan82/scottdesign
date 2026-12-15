/*
 * The shape of a project: its home page card, its teaser in the "Next" link and its case study.
 * The projects themselves are in src/content/projects/, one file each.
 */
import type { CaseStudy } from './caseStudyTypes.ts'

/** An image with its real pixel size, so the browser can reserve space before it loads. */
export type ImageInfo = {
  src: string
  alt: string
  width: number
  height: number
}

export type QuickLook = {
  role: string
  teamAndTimeline: string
  keyDecision: string
  /** The "before" picture under Key decision. */
  beforeImage: ImageInfo
  beforeCaption: string
  /** Small inner padding inside the image's white box (only for very small screenshots). */
  beforeImagePadded?: boolean
  /** The third column: a label, a big line and a small note. */
  highlight: { label: string; value: string; note: string }
}

export type ProjectCard = {
  image: ImageInfo
  /** A different image for phones, when the desktop one doesn't work at that size. */
  mobileImage?: ImageInfo
  /**
   * 'bleed': the image sits straight on the page.
   * 'matted': a white UI screenshot, shown centered in a white box with a thin border.
   */
  imageStyle: 'bleed' | 'matted'
  stat: string
  statLabel: string
  headline: string
  problem: string
  whatIDid: string
  result: string
  trickyPart: string
  /** Text on the orange button that opens the case study. */
  cta: string
  quickLook: QuickLook
}

export type Project = {
  /** Used in the URL: /work/<slug>, and in the home card anchor: #work-<slug>. */
  slug: string
  name: string
  company: string
  card: ProjectCard
  /** Shown in the "Next" link at the bottom of the case study before this one. */
  teaser: { headline: string; tagline: string }
  /** The case study page, /work/<slug>. */
  caseStudy: CaseStudy
}
