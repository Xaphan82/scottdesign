/*
 * The four case studies, in the order they appear everywhere on the site:
 * home cards, numbering and the "Next project" links.
 *
 * All project text lives here so it can be edited in one place.
 * Text is copied verbatim from the designs in design-handoff/designs.
 */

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
}

export const projects: readonly Project[] = [
  {
    slug: 'store-resources',
    teaser: {
      headline: 'Cut $5M a year in licensing by redesigning a core store app.',
      tagline: 'Starbucks store iPad app',
    },
    name: 'Store Resources',
    company: 'Starbucks',
    card: {
      image: {
        src: '/images/store-resources/card.webp',
        alt: 'Two redesigned Store Resources screens: the category menu and the Food page',
        width: 1920,
        height: 1000,
      },
      imageStyle: 'bleed',
      stat: '~$5M',
      statLabel: 'Yearly licensing cost removed',
      headline: 'Cut $5M a year in licensing by redesigning a core store app.',
      problem:
        'A licensed iPad app cost about $5M a year, the cost grew with every device, and partners struggled to find anything in it.',
      whatIDid:
        'I scoped a consultant’s ambitious concept down to two templates, clear categories, and search on every screen.',
      result: 'Shipped on time and on budget, before the license ran out.',
      trickyPart:
        'Replacing one of Starbucks’ most used store apps by a fixed end date, while eliminating its major usability issues.',
      cta: 'See how it shipped by the deadline',
      quickLook: {
        role: 'Lead product designer',
        teamAndTimeline: 'Product manager, UX researcher, 10 engineers, 6 content teams · about 6 months',
        keyDecision:
          'Trade the consultant’s custom screens for two templates the CMS and engineers could deliver before the license ended.',
        beforeImage: {
          src: '/images/store-resources/old-folder.webp',
          alt: 'Before: the old app, a grid of identical PDF icons',
          width: 1620,
          height: 2160,
        },
        beforeCaption: 'Before: a grid of identical PDF icons',
        highlight: { label: 'Scale', value: '10.9K stores, 530K sessions a year', note: 'Before the redesign' },
      },
    },
  },
  {
    slug: 'playbuilder',
    teaser: {
      headline: 'Transformed coffeehouse play calling with drag and drop simplicity.',
      tagline: 'Starbucks store iPad app',
    },
    name: 'Playbuilder',
    company: 'Starbucks',
    card: {
      image: {
        src: '/images/playbuilder/card.webp',
        alt: 'Two Playbuilder Flex Play screens: dragging a routine onto a position, and assigning a partner from a panel',
        width: 1920,
        height: 1000,
      },
      imageStyle: 'bleed',
      stat: '73%',
      statLabel: 'Less time to deploy partners',
      headline: 'Transformed coffeehouse play calling with drag and drop simplicity.',
      problem:
        'Every change to a play meant leaving the floor map for a long list of partners, with many repeated taps.',
      whatIDid:
        'I led UX design for changing a play right on the floor map, with drag and drop and a tap option for accessibility.',
      result:
        'Deploying partners took 73% less time, and the right partners were above the fold 90% of the time.',
      trickyPart:
        'Playcallers change plays mid-rush, so every change has to take seconds and work for partners who can’t drag.',
      cta: 'See how deploy time dropped 73%',
      quickLook: {
        role: 'Lead UX designer',
        teamAndTimeline: 'Product manager, contract designer, UX researcher, development team · 4 months',
        keyDecision:
          'Drag for speed, tap for access. In-store testing showed dragging was hard for some partners, so every change can also be made with a tap.',
        beforeImage: {
          src: '/images/playbuilder/before-partner-list.webp',
          alt: 'Before: the original Change partner screen, a full-screen list of names',
          width: 960,
          height: 1071,
        },
        beforeCaption: 'Before: a full-screen list for every change',
        highlight: {
          label: 'Tested in',
          value: 'Coffeehouses, on the iPad playcallers use',
          note: 'Multiple rounds of usability testing',
        },
      },
    },
  },
  {
    slug: 'partner-hub',
    teaser: {
      headline: 'Rebuilt Starbucks’ intranet around partners’ top tasks.',
      tagline: 'Starbucks intranet redesign',
    },
    name: 'Partner Hub',
    company: 'Starbucks',
    card: {
      image: {
        src: '/images/partner-hub/card.webp',
        alt: 'The redesigned Partner Hub home screen in its morning, afternoon and evening states',
        width: 2240,
        height: 1005,
      },
      mobileImage: {
        src: '/images/partner-hub/home-desktop.jpg',
        alt: 'The redesigned Partner Hub home screen, greeting the partner above a grid of top-task links',
        width: 1070,
        height: 1480,
      },
      imageStyle: 'bleed',
      stat: '57 → 76',
      statLabel: 'Usability score (SUS), D Grade to B Grade',
      headline: 'Rebuilt Starbucks’ intranet around top tasks for 90,000+ partners.',
      problem:
        '73% of partners found it hard to find what they needed, and the site had to move to a new platform on a fixed deadline.',
      whatIDid:
        'I led UX strategy, rebuilt the sitemap around top tasks, and designed the home screen, navigation and page templates.',
      result:
        'Usability rose from below the industry average to above it, and partner approval rose 48%.',
      trickyPart:
        'Moving every department’s content to a new platform on a fixed deadline, while also changing how it’s organized.',
      cta: 'See how usability went from 57 to 76',
      quickLook: {
        role: 'Lead UX: strategy, information architecture, interaction design, usability',
        teamAndTimeline: 'PM, visual designer, UX researcher, development team · about 8 months',
        keyDecision:
          'Rebuild the sitemap around partners’ top tasks instead of moving the old structure, then tree test it with store managers and shift supervisors.',
        beforeImage: {
          src: '/images/partner-hub/old-mega-menu.jpg',
          alt: 'Before: the old Benefits mega menu, with more than 35 links',
          width: 1546,
          height: 747,
        },
        beforeCaption: 'Before: one of the old mega menus',
        highlight: {
          label: 'In their words',
          value:
            '“I like quick buttons to find things easier, I like the way info is organized much better… I think it’s miles above what it used to be.”',
          note: '— Store manager',
        },
      },
    },
  },
  {
    slug: 'eagle-prep',
    teaser: {
      headline: 'Cut device assembly time by 51% with one guided workflow.',
      tagline: 'Digital Control Inc · manufacturing software',
    },
    name: 'Eagle Prep',
    company: 'Digital Control Inc',
    card: {
      image: {
        src: '/images/eagle-prep/assembly-setup.png',
        alt: 'The redesigned Eagle Prep Assembly setup screen, with a three-step progress bar',
        width: 1203,
        height: 808,
      },
      imageStyle: 'matted',
      stat: '51%',
      statLabel: 'Less assembly time',
      headline: 'One guided workflow for building a device.',
      problem:
        'Three departments shared a manufacturing tool with 15 unordered functions and unexplained failures.',
      whatIDid:
        "I mapped each department's steps and designed a three-step workflow built for bar code scanners.",
      result: 'Assembly time dropped by 51%, and every scan error now explains how to fix it.',
      trickyPart:
        'Assemblers build five units at a time with a scanner in hand, so every extra click is multiplied.',
      cta: 'See the workflow behind 51%',
      quickLook: {
        role: 'Sole UX designer, research through developer handoff',
        teamAndTimeline: 'Product managers, engineers, software QA · 6-month MVP',
        keyDecision:
          'Make scanning the main input. Each scan is checked as it happens, and a bad scan shows the correct format instead of just failing.',
        beforeImage: {
          src: '/images/eagle-prep/original-app.webp',
          alt: 'Before: the original app, a single list of 15 function buttons',
          width: 338,
          height: 524,
        },
        beforeImagePadded: true,
        beforeCaption: 'Before: one list of 15 functions',
        highlight: {
          label: 'Owned by',
          value: 'Assembly, quality assurance and device configuration',
          note: 'Each step has one clear owner',
        },
      },
    },
  },
]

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
