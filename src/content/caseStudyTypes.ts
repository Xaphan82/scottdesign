/*
 * The shape of a case study. Every case study page is built from data of this shape,
 * so all four pages share one layout and one set of components.
 *
 * A section's body is a list of "blocks" (paragraphs, a row of figures, a numbered list...).
 * Each block has a `type`, and the page draws each type with its own component
 * (see src/components/case-study/Blocks.tsx). New kinds of content get a new block type.
 */
import type { ImageInfo } from './projects'

/** One image with an optional caption below it. */
export type Figure = {
  image: ImageInfo
  caption?: string
  /** Width the figure aims for on wide screens, in px. It shrinks to fit narrower screens. */
  width: number
  /** Grow to share any spare space in the row (instead of stopping at `width`). */
  grow?: boolean
}

/** A label + text pair, e.g. Role: Lead product designer. */
export type Fact = { label: string; value: string }

/** A big orange number with a label under it. */
export type Stat = { value: string; label: string }

/** A numbered item with a title and a sentence. */
export type ListItem = { title: string; text: string }

export type Decision = {
  title: string
  paragraphs: string[]
  figures: Figure[]
}

export type Block =
  /** Body text. */
  | { type: 'paragraphs'; paragraphs: string[] }
  /** A row of images that wraps on narrow screens, with an optional caption under the whole row. */
  | { type: 'figures'; figures: Figure[]; caption?: string; spacing?: 'normal' | 'large' }
  /** Numbered rows separated by thin rules (like "How I work" on the home page). */
  | { type: 'numberedList'; items: ListItem[]; titleWidth?: number }
  /** Numbered cards in a row, for the steps of a process. */
  | { type: 'steps'; items: ListItem[] }
  /** "Decision 01", "Decision 02"...: each with a heading, text and images. */
  | { type: 'decisions'; items: Decision[] }
  /** Closing text beside one very large stat. */
  | { type: 'outcome'; paragraphs: string[]; stat: Stat }

export type CaseStudySection = {
  /** Anchor for the "Jump to" links, e.g. "problem" → #problem. */
  id: string
  /** Text of the "Jump to" link. */
  navLabel: string
  /** The orange mono label, e.g. "// the problem". */
  label: string
  title: string
  blocks: Block[]
}

export type CaseStudy = {
  /** Must match a project's slug in projects.ts. */
  slug: string
  title: string
  intro: string
  heroFigures: Figure[]
  atAGlance: Fact[]
  stats: Stat[]
  /** "In short": each item starts with a gray lead word, e.g. "Problem." */
  inShort: { lead: string; text: string }[]
  sections: CaseStudySection[]
}
