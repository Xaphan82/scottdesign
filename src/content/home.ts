/*
 * Home page copy, other than the project cards (those are in projects/).
 * Copied verbatim from 01-home-desktop and 02-home-mobile.
 */
import { site } from './site.ts'

export const hero = {
  status: 'Open to senior design roles · Seattle or remote',
  /** The headline in three parts; the middle part is shown in a lighter gray. */
  headline: {
    before: 'I am a human-centered designer that creates ',
    highlight: 'desirable, intuitive, and accessible',
    after: ' experiences.',
  },
  intro: 'Experienced creating enterprise, B2B and AI-powered products at Starbucks, Microsoft and FINRA.',
} as const

/** Browser tab title and search/link preview description for the home page. */
export const homeMeta = {
  title: `${site.name} · ${site.role}`,
  /** The same sentence as the hero intro. */
  description: hero.intro,
} as const

export const howIWork = {
  label: '// what I bring',
  title: 'A designer who speaks engineering',
  items: [
    {
      title: 'Designs that ship',
      text: "I scope with engineers from day one, so the design is buildable before it’s polished.",
    },
    {
      title: 'Beyond the happy path',
      text: '13 years as a full-stack developer taught me where software breaks, so I design for errors, real data and edge cases from the start.',
    },
    {
      title: 'Fluent in data',
      text: 'Years of writing software and database code mean I speak engineering’s language and hand off designs they can build.',
    },
  ],
} as const

export const selectedWork = {
  label: '// selected work',
  title: 'Work that moved the numbers',
} as const

/** Labels inside every project card. */
export const cardLabels = {
  problem: 'Problem',
  whatIDid: 'What I did',
  result: 'Result',
  trickyPart: 'The tricky part',
  quickLook: 'Quick look',
  role: 'My role',
  teamAndTimeline: 'Team and timeline',
  keyDecision: 'Key decision',
} as const

/** Informational rows only: these projects have no case study pages. */
export const moreWork = {
  label: '// more work',
  title: 'More projects',
  items: [
    { name: 'Speed Dating', context: 'Starbucks · Hack Week award', result: 'Task time down 82%' },
    { name: 'Microsoft Managed Desktop', context: 'Microsoft · Intune', result: 'Assessment time cut 53%' },
    { name: 'My Time', context: 'FINRA', result: 'Time on task down 58%, 3,000+ users' },
    { name: 'Digital Datalog Management', context: 'Digital Control Inc.', result: 'Data entry time down 92%' },
  ],
} as const

export type Era = 'engineer' | 'designer'

export type Milestone = {
  era: Era
  years: string
  title: string
  place: string
}

export const about = {
  label: '// how I got here',
  title: 'From developer to designer',
  lead: 'I started out writing code. Somewhere along the way I got more interested in the people using it.',
  paragraphs: [
    'Thirteen years building e-commerce, government and healthcare software taught me what it takes to ship. Human-centered design taught me to start with the people. I bring both to every project.',
    'Outside of work, you will find me playing with my kids, riding down mountains in the winter, and wakeboarding in the summer. I still write code for fun and I am always up for learning.',
  ],
  eras: {
    engineer: 'Engineer · 2004–2018',
    designer: 'Designer · 2018–today',
  } satisfies Record<Era, string>,
  /** Oldest first. The last one is the current role and gets a filled dot. */
  timeline: [
    { era: 'engineer', years: '2004', title: 'BS, Computer Science', place: 'Central Washington University' },
    { era: 'engineer', years: '2005–2018', title: 'Full-stack developer', place: 'E-commerce, government, healthcare' },
    { era: 'designer', years: '2018', title: 'MS, Human Centered Design and Engineering', place: 'University of Washington' },
    { era: 'designer', years: '2019–2020', title: 'UX Designer III', place: 'Digital Control Inc.' },
    { era: 'designer', years: '2020', title: 'UI Designer', place: 'Microsoft · Intune' },
    { era: 'designer', years: '2020–2021', title: 'UX Designer', place: 'FINRA' },
    { era: 'designer', years: '2021–2026', title: 'Senior Product Designer', place: 'Starbucks' },
  ] satisfies Milestone[],
}
