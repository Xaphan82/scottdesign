/*
 * Text that's the same on every case study page. Change it here and all four pages update.
 */

/** Labels in the case study layout itself. */
export const caseStudyLabels = {
  /** Link back to the project's card on the home page. */
  backToWork: '← All work',
  /** Read by screen readers for the Role/Team/Timeline row; not shown on screen. */
  atAGlance: 'At a glance',
  inShort: 'In short',
  jumpTo: 'Jump to',
  /** Read by screen readers for the Jump to links; not shown on screen. */
  jumpToNav: 'In this case study',
  /** Before the next project's name at the bottom of the page: "Next — Playbuilder". */
  next: 'Next',
  /** Above the project name in each case study's link preview image. */
  shareImage: '// case study',
} as const

/**
 * Sections that most case studies have, each with:
 * - id: the anchor its "Jump to" link scrolls to (#problem)
 * - navLabel: the "Jump to" link text
 * - label: the orange mono label above the section's heading
 *
 * A case study uses one with `...commonSections.problem` (copy all three in), then adds its
 * own title and content. A section that needs different text types its own id, navLabel and label.
 */
export const commonSections = {
  problem: { id: 'problem', navLabel: 'Problem', label: '// the problem' },
  research: { id: 'research', navLabel: 'Research', label: '// research' },
  decisions: { id: 'decisions', navLabel: 'Decisions', label: '// key decisions' },
  outcome: { id: 'outcome', navLabel: 'Outcome', label: '// the outcome' },
  learned: { id: 'learned', navLabel: 'What I learned', label: '// what I learned' },
} as const
