/*
 * Everything about Playbuilder in one place: its card on the home page, its teaser in the
 * "Next" link at the bottom of the case study before it, and its case study page.
 *
 * Text that appears in more than one of those places is written once, in `shared` below.
 * Change it there and every place that uses it updates.
 *
 * Text copied verbatim from 06-playbuilder-desktop and 07-playbuilder-mobile,
 * with Scott's later edits.
 */
import { commonSections } from '../caseStudyLabels.ts'
import type { CaseStudy } from '../caseStudyTypes.ts'
import type { ImageInfo, Project } from '../projectTypes.ts'

const shared = {
  /** Case study title, home card headline and "Next" teaser. */
  headline: 'Transformed coffeehouse play calling with drag and drop simplicity.',
  role: 'Lead UX designer',
  /** The big number on the home card, and the first and closing stats on the case study. */
  mainStat: { value: '73%', label: 'Less time to deploy partners' },
}

/** iPad screenshots come in two sizes, both 3:4. */
function ipad(file: string, alt: string, size: 'small' | 'large'): ImageInfo {
  const [width, height] = size === 'small' ? [768, 1024] : [1536, 2048]
  return { src: `/images/playbuilder/${file}`, alt, width, height }
}

/** The two "before" screenshots, 960 × 1071. */
function before(file: string, alt: string): ImageInfo {
  return { src: `/images/playbuilder/${file}`, alt, width: 960, height: 1071 }
}

const caseStudy: CaseStudy = {
  title: shared.headline,
  intro:
    'Playbuilder is the iPad app that Starbucks store leaders use to place partners (employees) in to positions and set their routines, called a play. I led UX design for a faster way to adjust a play mid-shift, right on the coffeehouse floor map.',
  heroFigures: [
    {
      image: ipad(
        'drag-partner.webp',
        'Flex play screen: a partner is dragged from one position to another on the coffeehouse floor map',
        'small',
      ),
      caption: 'Drag a partner to a new position',
      width: 440,
    },
    {
      image: ipad(
        'drag-routine.webp',
        'Flex play screen: a Blended Beverage Routine is dragged onto position 2 on the floor map',
        'large',
      ),
      caption: 'Drag a routine onto a partner',
      width: 440,
    },
  ],
  atAGlance: [
    { label: 'Role', value: shared.role },
    { label: 'Team', value: 'Product manager, contract designer, UX researcher, development team' },
    { label: 'Timeline', value: '2022 · 4 months' },
    { label: 'Platform', value: 'iPad app used in Starbucks coffeehouses' },
  ],
  stats: [
    shared.mainStat,
    { value: '90%', label: 'Of the time, the right partners were above the fold' },
    { value: '1 screen', label: 'For every play change, no round trips' },
  ],
  inShort: [
    {
      lead: 'Problem.',
      text: 'Every change to a play meant leaving the floor map for a long list, with little information and many repeated taps.',
    },
    {
      lead: 'Approach.',
      text: 'Interviews and surveys with store partners, then usability testing on iPad prototypes in coffeehouses.',
    },
    {
      lead: 'Result.',
      text: 'Flexing a play became drag and drop on the map, with tapping for partners who can’t drag, and deploying partners took 73% less time.',
    },
  ],
  sections: [
    {
      ...commonSections.problem,
      title: 'Every change meant leaving the map',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: [
            'Playcallers, the store managers and shift supervisors who run the floor, make quick calls as staffing and customer demand shift through the day. Playbuilder already recommended a play for the number of partners on the floor, but adjusting it was slow.',
            'To change one position, a playcaller left the floor map for a full-screen list of every partner, picked a name, and came back. Then did it again for the next position.',
          ],
        },
        {
          type: 'figures',
          // Two arrows, one above the other: to the list and back.
          separator: { wide: ['→', '←'], narrow: '↓' },
          figures: [
            {
              image: before('before-floor-map.webp', 'The original Playbuilder home screen: a floor map with three assigned partners'),
              width: 360,
              grow: true,
            },
            {
              image: before('before-partner-list.webp', 'The original Change partner screen: a full-screen list of partner names'),
              width: 360,
              grow: true,
            },
          ],
          caption: 'Before: each change went from the map to a full-screen list and back',
        },
        {
          type: 'numberedList',
          items: [
            {
              title: 'Leaving the context',
              text: 'The decision happened on a separate screen, away from the floor map it affected.',
            },
            {
              title: 'Not enough information',
              text: 'Playcallers didn’t have what they needed at hand to make the call quickly.',
            },
            {
              title: 'Repetitive actions',
              text: 'A few changes meant the same round trip again and again, mid-rush.',
            },
          ],
        },
      ],
    },
    {
      ...commonSections.research,
      title: 'Testing on the iPad, in the coffeehouse',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: [
            'I worked with our UX researcher to interview and survey store partners about how plays change during a shift. Then we took interactive iPad prototypes into coffeehouses and watched playcallers use them, round after round, with changes after each.',
          ],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Interviews and surveys',
              text: 'With store partners, to understand how plays change during a shift',
            },
            { title: 'iPad prototypes', text: 'Interactive prototypes of drag and drop on the floor map' },
            { title: 'In-store usability testing', text: 'Tested in coffeehouses, on the iPad playcallers use' },
            { title: 'Iterate', text: 'Regrouped partners, cleared screen space, added tap to assign' },
            { title: 'Refine and release', text: 'Tested again after each change, then readied for release' },
          ],
        },
        {
          type: 'figures',
          spacing: 'large',
          figures: [
            {
              image: ipad('iteration-original.webp', 'Original design: floor map with partners listed below', 'small'),
              title: 'Original',
              caption: 'The map, with changes made on another screen.',
              width: 260,
              grow: true,
            },
            {
              image: ipad('iteration-first.webp', 'First iteration: all of today’s partners shown above the floor map', 'large'),
              title: 'First iteration',
              caption: 'An all-in-one view, with many ways to see partners.',
              width: 260,
              grow: true,
            },
            {
              image: ipad('iteration-later.webp', 'Later iteration: partners grouped into tabs above a larger floor map', 'large'),
              title: 'Later iteration',
              caption: 'Clearer grouping and affordances, and more room for the map.',
              width: 260,
              grow: true,
            },
          ],
        },
      ],
    },
    {
      ...commonSections.decisions,
      title: 'Designed for a mid-rush decision',
      blocks: [
        {
          type: 'decisions',
          items: [
            {
              title: 'Flex the recommended play on the floor map',
              paragraphs: [
                'The recommended play stays the starting point. Flex Play turns the map into the workspace: partners drag straight into positions, and the map shows which positions are open and how many remain as you move them.',
              ],
              figures: [
                {
                  image: ipad(
                    'recommended-play.webp',
                    'Playbuilder home screen showing the recommended play on the floor map, with a Flex Play button',
                    'large',
                  ),
                  caption: 'The recommended play, one tap from flexing',
                  width: 360,
                },
                {
                  image: ipad('drag-partner.webp', 'Dragging a partner to a new position on the floor map', 'small'),
                  caption: 'Positions show what is open as you drag',
                  width: 360,
                },
              ],
            },
            {
              title: 'Drag for speed, tap for access',
              paragraphs: [
                'Dragging tested as the most intuitive way to make a change. But in-store testing showed it was hard for partners with limited motor function. So every change can also be made by tapping a position and choosing a partner from a panel beside the map.',
              ],
              figures: [
                {
                  image: ipad(
                    'assign-partner-panel.webp',
                    'Tapping a position opens an Assign Partner panel beside the floor map, grouped by this daypart and outside the daypart',
                    'large',
                  ),
                  caption: 'Tap a position to assign from a panel',
                  width: 536,
                },
              ],
            },
            {
              title: 'Put the most likely partners first, without hiding the rare ones',
              paragraphs: [
                'Partners are grouped by who is working this daypart, outside it, not scheduled, or borrowed. Sorting by daypart put the partners a playcaller needed above the fold at least 90% of the time.',
                'Borrowed partners, who normally work at another store, were the hardest case. They rarely come up, but when they do, a playcaller needs to find and add one quickly, so they get their own group instead of a hidden search.',
              ],
              figures: [
                {
                  image: ipad(
                    'iteration-later.webp',
                    'Assign play screen with tabs for This daypart, Outside this daypart, Not scheduled and Borrowed',
                    'large',
                  ),
                  caption: 'Groups by daypart, with borrowed partners one tap away',
                  width: 440,
                },
              ],
            },
            {
              title: 'Move routines the same way',
              paragraphs: [
                'Routines, the tasks each partner owns, use the same drag and drop: pick one up and drop it on a position, or drag it to the trash. One interaction for people and tasks keeps the whole play fast to adjust.',
              ],
              figures: [
                {
                  image: ipad('drag-routine.webp', 'Dragging a Blended Beverage Routine onto position 2', 'large'),
                  caption: 'Drag a routine onto a partner',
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
      title: 'Playcalling became quick, and even fun',
      blocks: [
        {
          type: 'outcome',
          paragraphs: [
            'Deploying partners in the coffeehouse took 73% less time. Coffeehouse partners loved the feature and said it made playcalling a fun and rewarding experience.',
            'Drag and drop shipped in about four months. I stayed on Playbuilder for about a year, designing and releasing more features.',
          ],
          stat: shared.mainStat,
        },
      ],
    },
    {
      ...commonSections.learned,
      title: 'Two things I’d do again',
      blocks: [
        {
          type: 'numberedList',
          titleWidth: 300,
          items: [
            {
              title: 'Watch what people do',
              text: 'Playcallers showed us what worked through their actions in the store, not just through what they told us.',
            },
            {
              title: 'Solve it together',
              text: 'The best ideas came from working through problems with store partners, research and engineering together.',
            },
          ],
        },
      ],
    },
  ],
}

export const playbuilder: Project = {
  slug: 'playbuilder',
  teaser: {
    headline: shared.headline,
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
    stat: shared.mainStat.value,
    statLabel: shared.mainStat.label,
    headline: shared.headline,
    problem:
      'Every change to a play meant leaving the floor map for a long list of partners, with many repeated taps.',
    whatIDid:
      'I led UX design for changing a play on the floor map, with drag and drop and a tap option for accessibility.',
    result:
      'Deploying partners took 73% less time, and the right partners were above the fold 90% of the time.',
    trickyPart:
      'Playcallers change plays mid-rush, so every change must be easily done in seconds.',
    cta: 'See how deploy time dropped 73%',
    quickLook: {
      role: shared.role,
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
  caseStudy,
}
