/*
 * Site-wide copy and links: header, footer and contact details.
 * Edit text here and it updates everywhere it's used.
 */

export const site = {
  name: 'Scott Andersen',
  email: 'contact@scottdesign.info',
  linkedInUrl: 'https://www.linkedin.com/in/scottdandersen/',
  /** Served from public/, so the path starts at the site root. */
  resumeUrl: '/Scott-Andersen-Resume.pdf',
  location: 'Seattle, WA',
} as const

/** Ids of the scroll targets the header links point at (see Behaviors in CLAUDE.md). */
export const anchors = {
  selectedWork: 'selected-work',
  about: 'about',
  contact: 'contact',
} as const

export const footer = {
  label: '// say hello',
  headline: "Hiring a senior product designer? I'd like to hear about your team.",
  credit: 'Designed by me in Figma. Built in React and TypeScript, pairing with Claude Code.',
} as const
