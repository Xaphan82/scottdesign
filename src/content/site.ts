/*
 * Site-wide copy and links: header, footer and contact details.
 * Edit text here and it updates everywhere it's used.
 */

export const site = {
  name: 'Scott Andersen',
  /** After the name in the home page's tab title and its link preview image. */
  role: 'Senior product designer',
  email: 'contact@scottdesign.info',
  linkedInUrl: 'https://www.linkedin.com/in/scottdandersen/',
  /** This site's code, linked from the footer. */
  githubUrl: 'https://github.com/Xaphan82/scottdesign',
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

/** Text of the header links (the same words on desktop and in the phone menu). */
export const nav = {
  work: 'Work',
  about: 'About',
  getInTouch: 'Get in touch',
} as const

/** Link text used in the header, menu, hero and footer. */
export const linkText = {
  resume: 'Resume',
  /** What screen readers hear for the Resume link. */
  resumeLabel: 'Resume (PDF, opens in a new tab)',
  linkedIn: 'LinkedIn',
  /** What screen readers hear for the LinkedIn link. */
  linkedInLabel: 'LinkedIn (opens in a new tab)',
  /** After the footer's credit line. */
  github: 'See the code',
  /** What screen readers hear for the GitHub link. */
  githubLabel: 'See the code on GitHub (opens in a new tab)',
} as const

/** The page shown for an address that doesn't exist. */
export const notFound = {
  label: '// 404',
  title: 'This page doesn’t exist.',
  body: 'The link may be old, or the address may have a typo.',
  backHome: '← Back to home',
  /** Browser tab title. */
  pageTitle: 'Page not found · Scott Andersen',
} as const

export const footer = {
  label: '// say hello',
  headline: "Hiring a senior product designer? I’d like to hear about your team.",
  credit: 'Designed by me in Figma. Built in React and TypeScript, pairing with Claude Code.',
} as const
