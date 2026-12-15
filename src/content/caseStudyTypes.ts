/*
 * The shape of a case study. Every case study page is built from data of this shape,
 * so all four pages share one layout and one set of components.
 *
 * A section's body is a list of "blocks" (paragraphs, a row of figures, a numbered list...).
 * Each block has a `type`, and the page draws each type with its own component
 * (see src/components/case-study/Blocks.tsx). New kinds of content get a new block type.
 */
import type { ImageInfo } from './projectTypes.ts'

/** One image with an optional caption below it. */
export type Figure = {
  image: ImageInfo
  /** Mono caption under the image. If `title` is set, this becomes the sentence under the title. */
  caption?: string
  /** A short bold title under the image, with `caption` as a sentence below it. */
  title?: string
  /**
   * Width the figure aims for: px (e.g. 360), shrinking to fit narrower screens,
   * or a share of the column (e.g. '88%') at every screen size.
   */
  width: number | `${number}%`
  /** Grow to share any spare space in the row (instead of stopping at `width`). */
  grow?: boolean
  /**
   * No white box or border: for images with a transparent background, which sit
   * directly on the page (like the project card images on the home page).
   */
  bare?: boolean
  /** Show the screenshot inside a white mat: this many px of white padding inside the border. */
  mat?: number
  /** On wide screens, show only the top part of the image at this height in px. */
  cropHeight?: number
}

/** A label + text pair, e.g. Role: Lead product designer. */
export type Fact = { label: string; value: string }

/** A big orange number with a label under it. */
export type Stat = { value: string; label: string }

/** A numbered item with a title and a sentence. */
export type ListItem = { title: string; text: string }

/** A mock form field in a picture of the app's UI (not a real input). */
export type MockField = {
  label: string
  value: string
  /** valid: green check · error: red border, icon and message · waiting: gray, no icon */
  state: 'valid' | 'error' | 'waiting'
  message?: string
}

export type ScanFormMock = { title: string; fields: MockField[] }

export type Decision = {
  title: string
  paragraphs: string[]
  figures?: Figure[]
  /** A picture of a form, drawn in HTML instead of a screenshot. */
  scanForm?: ScanFormMock
  /** Mono caption under the decision's images (or form). */
  caption?: string
}

export type Quote = { text: string; attribution: string }

export type WorkflowStage = {
  /** The department that owns this step. */
  owner: string
  title: string
  steps: string[]
  /** What happens at the end of the step: an error path, or success. */
  outcome: {
    kind: 'error' | 'success'
    /** Short label on the desktop diagram's arrow, e.g. "scan error". */
    shortCondition: string
    /** Longer label on phones, e.g. "If a scan errors". */
    condition: string
    lead: string
    text: string
  }
}

export type Block =
  /** Body text. */
  | { type: 'paragraphs'; paragraphs: string[] }
  /**
   * Images with an optional caption under the whole group.
   * row (default): side by side, wrapping on narrow screens. stack: one above the other.
   * separator: a symbol between two figures on wide screens (and another when they stack on phones,
   * e.g. ↓). A list of symbols, e.g. ['→', '←'], is drawn one above the other.
   */
  | {
      type: 'figures'
      figures: Figure[]
      caption?: string
      spacing?: 'normal' | 'large'
      layout?: 'row' | 'stack'
      separator?: { wide: string | string[]; narrow: string }
    }
  /** Text on the left, one figure on the right (stacked on phones). */
  | { type: 'textWithFigure'; paragraphs: string[]; figure: Figure }
  /** A row of big orange numbers inside a section. */
  | { type: 'stats'; stats: Stat[]; spacing?: 'normal' | 'large' }
  /** Numbered rows separated by thin rules (like "What I bring" on the home page). */
  | { type: 'numberedList'; items: ListItem[]; titleWidth?: number }
  /** Numbered cards in a row, for the steps of a process. */
  | { type: 'steps'; items: ListItem[] }
  /** "Decision 01", "Decision 02"...: each with a heading, text and images. */
  | { type: 'decisions'; items: Decision[] }
  /** Closing text beside one very large stat. */
  | { type: 'outcome'; paragraphs: string[]; stat: Stat; spacing?: 'normal' | 'tight' }
  /** A 0–100 scale showing a score moving from one value to another, with a reference mark. */
  | {
      type: 'scoreChart'
      /** Mono label above the chart. */
      title?: string
      /** What a screen reader says instead of reading the chart's pieces. */
      description: string
      /** `detail` (e.g. the grade) goes on its own line below the label (e.g. the date). */
      from: { value: number; label: string; detail?: string }
      to: { value: number; label: string; detail?: string }
      reference: { value: number; label: string }
      /** The overall change, e.g. (+33%), shown smaller beside the new score. */
      change?: string
      /** The part of the scale to show, e.g. 50 to 85. Leave out for the full 0 to 100. */
      scale?: { min: number; max: number }
      /** Shaded bands behind the line, e.g. letter grades: `label` shows from `from` up to `to`. */
      bands?: { label: string; from: number; to: number }[]
    }
  /** Before/after bars, each rating out of 10. */
  | {
      type: 'ratings'
      title: string
      rows: { label: string; before: number; after: number }[]
      legend: { before: string; after: string }
    }
  /** One large quote, then smaller ones side by side. */
  | { type: 'quotes'; featured: Quote; others: Quote[] }
  /** Three departments' steps as a flow diagram (desktop) or a list of cards (phones). */
  | { type: 'workflow'; stages: WorkflowStage[]; caption: string }

export type CaseStudySection = {
  /** Anchor for the "Jump to" links, e.g. "problem" → #problem. */
  id: string
  /** Text of the "Jump to" link. Leave out to keep the section out of "Jump to". */
  navLabel?: string
  /** The orange mono label, e.g. "// the problem". */
  label: string
  title: string
  blocks: Block[]
}

export type CaseStudy = {
  title: string
  intro: string
  /** Slightly narrower title and intro, to match a design whose lines break differently. */
  narrowIntro?: boolean
  heroFigures: Figure[]
  atAGlance: Fact[]
  stats: Stat[]
  /** Minimum width of each stat at the top, in px, if the design differs from the usual 180 (140 on phones). */
  statMinWidth?: number
  /** "In short": each item starts with a gray lead word, e.g. "Problem." */
  inShort: { lead: string; text: string }[]
  sections: CaseStudySection[]
}
