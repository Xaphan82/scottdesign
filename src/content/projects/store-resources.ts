/*
 * Everything about Store Resources in one place: its card on the home page, its teaser in the
 * "Next" link at the bottom of the case study before it, and its case study page.
 *
 * Text that appears in more than one of those places is written once, in `shared` below.
 * Change it there and every place that uses it updates.
 *
 * Text copied verbatim from 04-store-resources-desktop and 05-store-resources-mobile,
 * with Scott's later edits.
 */
import { commonSections } from '../caseStudyLabels.ts'
import type { CaseStudy } from '../caseStudyTypes.ts'
import type { ImageInfo, Project } from '../projectTypes.ts'

const shared = {
  /** Case study title, home card headline and "Next" teaser. */
  headline: 'Cut $5M a year in licensing by redesigning a core store app.',
  role: 'Lead product designer',
  /** The big number on the home card, and the first and closing stats on the case study. */
  mainStat: { value: '~$5M', label: 'Yearly licensing cost removed' },
}

/** All Store Resources screenshots are iPad screens, 1620 × 2160. */
function ipad(file: string, alt: string): ImageInfo {
  return { src: `/images/store-resources/${file}`, alt, width: 1620, height: 2160 }
}

const caseStudy: CaseStudy = {
  title: shared.headline,
  intro:
    "Store Resources is the primary reference app for Starbucks partners (employees) in about 11,000 Starbucks coffeehouses. It’s used to find recipes, promotions, standards and training. I designed its replacement, built in-house, to retire a costly licensed app by a fixed date and resolve some of its biggest usability issues along the way.",
  heroFigures: [
    {
      image: ipad(
        'menu.webp',
        'Store Resources menu listing seven categories: Communications and Promotions, Beverage, Food, Starbucks Standards, Training, Equipment and Technology, Testing and Innovation',
      ),
      caption: 'Seven clear categories, one menu',
      width: 440,
    },
    {
      image: ipad('food.webp', 'Food category page with featured offerings, Starbucks Standards and Resources sections'),
      caption: 'A first-level page: Food',
      width: 440,
    },
  ],
  atAGlance: [
    { label: 'Role', value: shared.role },
    { label: 'Team', value: 'Product manager, UX researcher, 10 engineers, 6 content teams' },
    { label: 'Timeline', value: '2025 · about 6 months, with a fixed end date' },
    { label: 'Platform', value: 'iPad app in about 11,000 coffeehouses' },
  ],
  stats: [
    shared.mainStat,
    { value: '10.9K', label: 'Stores using the app' },
    { value: '530K', label: 'Sessions a year, before the redesign' },
  ],
  inShort: [
    {
      lead: 'Problem.',
      text: 'The old licensed app cost about $5M a year, climbed with every device, and partners struggled to find what they needed quickly.',
    },
    {
      lead: 'Approach.',
      text: 'Started with an ambitious concept led by a design consultant, then scoped it down to a realistic MVP that still met partners’ needs.',
    },
    {
      lead: 'Result.',
      text: 'Shipped on time and on budget, with clear categories and search one tap away on every screen.',
    },
  ],
  sections: [
    {
      ...commonSections.problem,
      title: 'An expensive app that was hard to use',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: [
            'Store partners opened the old app about 530,000 times a year across North America. It was one of Starbucks’ most-used store apps. It was also licensed from a vendor for about $5M a year, a cost that grew with every device, and the license had a fixed end date.',
            'The challenge: replace it before that date, while eliminating its major usability issues.',
            'When I joined, a design consultant Starbucks was working with had already created an ambitious concept, with custom screens for each area of the app. Partners liked it, but it was far more than the CMS and the team could build before the license ran out.',
          ],
        },
        {
          type: 'figures',
          figures: [
            {
              image: ipad('old-home.webp', 'The old app’s home screen: rows of identical green category tiles'),
              width: 360,
              grow: true,
            },
            {
              image: ipad('old-folder.webp', 'The old app’s Train a Barista folder: a grid of identical PDF icons'),
              width: 360,
              grow: true,
            },
          ],
          caption: 'The old app: long, flat menus that led to grids of identical document icons',
        },
        {
          type: 'numberedList',
          items: [
            { title: 'A flat structure', text: 'Just two levels: dozens of folders, each holding a long grid of files.' },
            {
              title: 'Everything looked the same',
              text: 'Identical icons gave partners nothing to scan for. They had to read every title.',
            },
            {
              title: 'Search didn’t help',
              text: 'Results were hard to read and often missed what partners were looking for.',
            },
          ],
        },
      ],
    },
    {
      ...commonSections.research,
      title: 'Testing the structure first',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: [
            'With our UX researcher, I ran a tree test of a new category structure with store partners before designing screens. The consultant’s concept tested well with partners, but it was too complex to build by the deadline. So I reworked the design around what the CMS and the team could deliver, and took Figma prototypes into coffeehouses to test with partners.',
          ],
        },
        {
          type: 'steps',
          items: [
            { title: 'Data audit', text: 'Usage data and the old app’s structure, content and search' },
            { title: 'Concept review', text: 'Tested well, but too complex to build by the deadline' },
            { title: 'Tree test', text: 'A new navigation tested with store partners' },
            { title: 'Two templates', text: 'Rebuilt the design around what the CMS and team could ship' },
            { title: 'Prototypes in stores', text: 'Figma prototypes tested with partners in coffeehouses' },
          ],
        },
        {
          type: 'figures',
          spacing: 'large',
          figures: [
            {
              image: ipad(
                'prototype-second-level.webp',
                'Prototype of a second-level page: Fall content grouped into Promotional Guides, Promotional Tools, Promotional Training, Monthly Update and Communications Video',
              ),
              caption: 'A prototype second-level page, grouped by content type',
              width: 440,
            },
          ],
        },
      ],
    },
    {
      ...commonSections.decisions,
      title: 'Designed to ship by a fixed date',
      blocks: [
        {
          type: 'decisions',
          items: [
            {
              title: 'Two templates instead of many custom screens',
              paragraphs: [
                'Instead of the consultant’s custom screens, every page uses one of two templates. A first-level page, like Food, shows featured items and groups of resources. A second-level page, like Food Cards, lists content in labeled groups. Six content teams could fill them through the CMS, and engineers could build them in time.',
              ],
              figures: [
                {
                  image: ipad('food.webp', 'Food, a first-level page with featured offerings and groups of resources'),
                  caption: 'First level: Food',
                  width: 440,
                },
                {
                  image: ipad(
                    'food-cards.webp',
                    'Food Cards, a second-level page listing items under Bagels, Egg Bites and Bakes, Breakfast Sandwiches and more',
                  ),
                  caption: 'Second level: Food Cards',
                  width: 440,
                },
              ],
            },
            {
              title: 'Categories partners recognize',
              paragraphs: [
                'Seven top-level categories, confirmed by tree testing, run from Beverage and Food to Training and Equipment. They live in a menu that opens from every screen, so partners can jump between areas without starting over.',
              ],
              figures: [
                {
                  image: ipad('menu.webp', 'Menu with seven categories'),
                  caption: 'The menu, open from any screen',
                  width: 536,
                },
              ],
            },
            {
              title: 'Search one tap away, with results you can read',
              paragraphs: [
                'Search sits in the header of every screen. Behind it, a better search engine and cleaner results help partners find a recipe or a guide by name instead of digging through folders.',
              ],
              figures: [
                {
                  image: ipad(
                    'beverage.webp',
                    'Beverage page with search and menu buttons in the header, featured offerings, Starbucks Standards and Resources',
                  ),
                  caption: 'Search in the header of every page',
                  width: 536,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      ...commonSections.outcome,
      title: 'Shipped on time and on budget',
      blocks: [
        {
          type: 'outcome',
          paragraphs: [
            'The new Store Resources replaced the licensed app before the license ended, removing about $5M a year in licensing costs that would only have grown.',
            'Partners got clear categories, pages they can scan and search on every screen. Because Starbucks now owns the app, it can keep improving it. AI-powered search is on the roadmap.',
          ],
          stat: shared.mainStat,
        },
      ],
    },
    {
      ...commonSections.learned,
      title: 'Two things I’d carry forward',
      blocks: [
        {
          type: 'numberedList',
          titleWidth: 300,
          items: [
            {
              title: 'A deadline is a design input',
              text: 'Choosing two templates over a concept we couldn’t finish is why the app shipped on time.',
            },
            {
              title: 'Templates need guardrails',
              text: 'Without content governance, some lists grew too long. Next time I’d set limits with content teams from the start.',
            },
          ],
        },
      ],
    },
  ],
}

export const storeResources: Project = {
  slug: 'store-resources',
  teaser: {
    headline: shared.headline,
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
    stat: shared.mainStat.value,
    statLabel: shared.mainStat.label,
    headline: shared.headline,
    problem:
      'A licensed iPad app cost about $5M a year, the cost grew with every device, and partners struggled to find what they needed quickly.',
    whatIDid:
      'I scoped a consultant’s ambitious concept down to two templates, clear categories and search on every screen.',
    result: 'Shipped on time and on budget, before the license ran out.',
    trickyPart:
      'Replacing one of Starbucks’ most-used store apps by a fixed end date, while eliminating its major usability issues.',
    cta: 'See how it shipped by the deadline',
    quickLook: {
      role: shared.role,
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
  caseStudy,
}
