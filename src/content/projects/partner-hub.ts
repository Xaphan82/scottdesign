/*
 * Everything about Partner Hub in one place: its card on the home page, its teaser in the
 * "Next" link at the bottom of the case study before it, and its case study page.
 *
 * Text that appears in more than one of those places is written once, in `shared` below.
 * Change it there and every place that uses it updates.
 *
 * Text copied verbatim from 08-partner-hub-desktop and 09-partner-hub-mobile, with Scott's later
 * edits, including the SUS numbers he corrected on Dec 9, 2026: starting score 57 (the designs
 * say 58), grade D (designs: D+) and a 33% rise (designs: 32%), and "Grade" written after each
 * grade ("B Grade").
 */
import { commonSections } from '../caseStudyLabels.ts'
import type { CaseStudy } from '../caseStudyTypes.ts'
import type { ImageInfo, Project } from '../projectTypes.ts'

const shared = {
  /** Case study title, home card headline and "Next" teaser. */
  headline: 'Rebuilt Starbucks’ intranet around top tasks for 90,000+ partners.',
  role: 'Lead UX: strategy, information architecture, interaction design, usability',
  /** The big number on the home card, and the first stat on the case study. */
  mainStat: { value: '57 → 76', label: 'Usability score (SUS), D Grade to B Grade' },
  /** In the home card's Quick look, and the large quote in the case study's outcome. */
  storeManagerQuote: {
    text: '“I like quick buttons to find things easier, I like the way info is organized much better… I think it’s miles above what it used to be.”',
    attribution: '— Store manager',
  },
}

function image(file: string, alt: string, width: number, height: number): ImageInfo {
  return { src: `/images/partner-hub/${file}`, alt, width, height }
}

const caseStudy: CaseStudy = {
  title: shared.headline,
  intro:
    'Partner Hub is where 90,000+ North American partners (employees) find store tools, pay, benefits and company news. It had to move to SharePoint Online before the old site lost support. I led UX strategy to turn that move into a ground-up redesign.',
  heroFigures: [
    {
      image: image(
        'home-morning-afternoon-evening.webp',
        'The redesigned Partner Hub home screen in its morning, afternoon and evening states, each greeting the partner and showing top-task links and alerts',
        2240,
        1009,
      ),
      caption: 'The new home screen greets partners and adapts through the day',
      width: 1120,
      grow: true,
      bare: true,
    },
  ],
  atAGlance: [
    { label: 'Role', value: shared.role },
    { label: 'Team', value: 'Product manager, visual designer, UX researcher, development team' },
    { label: 'Timeline', value: 'About 8 months, 2024' },
    { label: 'Platform', value: 'On-premises SharePoint to SharePoint Online' },
  ],
  stats: [
    shared.mainStat,
    { value: '+48%', label: 'Partner approval of the site' },
    { value: '~10', label: 'Content teams moved to new templates' },
  ],
  inShort: [
    {
      lead: 'Problem.',
      text: '73% of partners said it was hard to find what they needed, and the site had to move platforms on a fixed deadline.',
    },
    {
      lead: 'Approach.',
      text: 'A sitemap rebuilt around top tasks and tested with store leaders, a task-first home screen and templates every content team could use.',
    },
    {
      lead: 'Result.',
      text: 'Usability rose from below to above the industry average, and partner approval rose 48%.',
    },
  ],
  sections: [
    {
      ...commonSections.problem,
      title: 'A platform move with a deadline, and a site partners couldn’t navigate',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: [
            'The on-premises SharePoint site was losing support, so Partner Hub had to move to SharePoint Online. That was the initial goal. The opportunity was to fix the site’s biggest usability problems and make it feel like Starbucks while we moved it.',
          ],
        },
        {
          type: 'stats',
          stats: [
            { value: '73%', label: 'Found it hard to find what they needed' },
            { value: '42%', label: 'Weren’t satisfied with Partner Hub' },
          ],
        },
        {
          type: 'paragraphs',
          paragraphs: [
            'The Health Tracker Survey pointed to four problems: ineffective search, content for top tasks that was hard to find, inconsistent content formats and a site that didn’t feel like Starbucks.',
          ],
        },
        {
          type: 'figures',
          layout: 'stack',
          figures: [
            {
              image: image(
                'old-home.jpg',
                'The old Partner Hub home page: five columns of store links, news tiles, quick links and discussion threads',
                1709,
                739,
              ),
              caption: 'Before: disparate links, buried content, no focus on who was using it',
              width: 856,
            },
            {
              image: image(
                'old-mega-menu.jpg',
                'The old Benefits mega menu, with more than 35 links across six groups',
                1546,
                747,
              ),
              caption: 'Before: mega menus that made content hard to discover',
              width: 775,
            },
          ],
        },
      ],
    },
    {
      id: 'moving-pieces',
      navLabel: 'Moving pieces',
      label: '// moving pieces',
      title: 'Many teams, one deadline',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: [
            'The move touched every team that published on Partner Hub or kept it running. Each had different needs, and all of them had to land at the same time.',
          ],
        },
        {
          type: 'numberedList',
          items: [
            {
              title: 'Content teams',
              text: 'About 10 teams, each making content their own way. I interviewed them to learn what their pages needed.',
            },
            {
              title: 'SharePoint development team',
              text: 'Built the new site and automated moving old pages into the new templates.',
            },
            {
              title: 'SharePoint IT',
              text: 'Ran the platform and set its limits, including how far pages could be customized.',
            },
            {
              title: 'Starbucks Operations',
              text: 'A key stakeholder for the store content coffeehouse leaders use every day.',
            },
            {
              title: 'Partners',
              text: '90,000+ people across North America who used the site daily.',
            },
          ],
        },
      ],
    },
    {
      ...commonSections.research,
      title: 'A sitemap rebuilt from the ground up around top tasks',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: [
            'Instead of moving the old structure as-is, I rebuilt the sitemap around what partners actually use the site for. I planned the research and reviewed the findings together with our UX researcher, and each round changed the map.',
            'We focused the MVP on coffeehouse leaders, our largest and most frequent users, with support partners as the secondary persona.',
          ],
        },
        {
          type: 'steps',
          items: [
            { title: 'Usage data', text: 'Reviewed usage data to understand which pages partners used and when' },
            { title: 'Interviews and surveys', text: 'Discovered and ranked top tasks and pain points' },
            { title: 'Task-first sitemap', text: 'Rebuilt around the top tasks to show when partners needed them' },
            {
              title: 'Tree testing',
              text: 'Store managers and shift supervisors found tasks in the new structure',
            },
            { title: 'Iterate', text: 'Research findings fueled the new versions of the sitemap' },
          ],
        },
        {
          type: 'figures',
          spacing: 'large',
          figures: [
            {
              image: image(
                'sitemap.webp',
                'The full sticky-note sitemap: top-level sections branching from the home page, with color-coded pages beneath each',
                2240,
                645,
              ),
              caption: 'Sitemap draft rebuilt around partners’ top tasks',
              width: 1120,
              grow: true,
            },
          ],
        },
      ],
    },
    {
      ...commonSections.decisions,
      title: 'Designed for the tasks partners come for',
      blocks: [
        {
          type: 'decisions',
          items: [
            {
              title: 'Put top tasks one tap from the home screen',
              paragraphs: [
                'The home screen leads with links to the tools coffeehouse leaders use most, then the top alerts, then stories that affect their coffeehouse. On a phone, the same tasks stack first.',
              ],
              figures: [
                {
                  image: image(
                    'home-phone.webp',
                    'The new home screen on a phone, with top-task links stacked first, then alerts and stories',
                    430,
                    1480,
                  ),
                  width: 217,
                  cropHeight: 740,
                },
                {
                  image: image(
                    'home-desktop.jpg',
                    'The new home screen on desktop, with a grid of top-task links, the top alert and stories',
                    1070,
                    1480,
                  ),
                  width: 537,
                  cropHeight: 740,
                },
              ],
              caption: 'Top tasks, then alerts, then stories',
            },
            {
              title: 'Replace mega menus with focused navigation and quick links',
              paragraphs: [
                'Five top-level sections replaced the old mega menus. Each opens a short list of areas next to contextual quick links to that area’s most-used tools, so a store leader can get to Cash Management or My Daily from anywhere.',
              ],
              figures: [
                {
                  image: image(
                    'navigation.webp',
                    'The new Store navigation: five areas such as Coffee and Beverage and Ops Excellence, with quick links to tools like Cash Management and Decision Center',
                    2108,
                    1129,
                  ),
                  width: '88%',
                },
              ],
              caption: 'Focused navigation with contextual quick links',
            },
            {
              title: 'Give every content team templates that work within SharePoint’s limits',
              paragraphs: [
                'SharePoint Online couldn’t produce highly customized pages, and about 10 teams each made content differently. I designed a standard and an advanced template that worked for most content, on every screen size. Engineering automated moving old pages into them.',
                'I taught teams to build effective pages with the templates through documentation and live sessions, and they went on to build the pages they needed without custom development.',
              ],
              figures: [
                {
                  image: image(
                    'page-templates.webp',
                    'The standard and advanced page templates, each shown on phone and desktop',
                    2240,
                    1231,
                  ),
                  width: 1120,
                  grow: true,
                  bare: true,
                },
              ],
              caption: 'Standard template (left) and advanced template (right)',
            },
          ],
        },
      ],
    },
    {
      ...commonSections.outcome,
      title: 'From below average to above it',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: [
            'The UX benchmarking study measured Partner Hub before the redesign and again after launch. The System Usability Scale (SUS) score rose 33%, passing the industry average of 68. Many top tasks reached a 100% completion rate.',
          ],
        },
        {
          type: 'scoreChart',
          title: 'System Usability Scale (SUS) improvement',
          description:
            'SUS score rose 33%, from 57, D Grade, in September 2023 to 76, B Grade, in April 2024. Industry average is 68.',
          from: { value: 57, label: 'Sept 2023', detail: 'D Grade' },
          to: { value: 76, label: 'Apr 2024', detail: 'B Grade' },
          reference: { value: 68, label: 'Industry avg 68' },
          change: '(+33%)',
          // Zoomed in: SUS scores rarely fall below 50, so 0 to 100 made the jump look small.
          scale: { min: 50, max: 85 },
          // Sauro-Lewis curved grading scale for SUS scores (F below 51.7, not labeled).
          bands: [
            { label: 'D', from: 51.7, to: 62.7 },
            { label: 'C', from: 62.7, to: 72.6 },
            { label: 'B', from: 72.6, to: 78.9 },
            { label: 'A', from: 78.9, to: 100 },
          ],
        },
        {
          type: 'ratings',
          title: 'SUS question highlights, average rating out of 10',
          rows: [
            { label: 'Likability', before: 5.6, after: 8.3 },
            { label: 'Learnability', before: 5.8, after: 7.8 },
            { label: 'Confidence', before: 5.6, after: 7.6 },
            { label: 'Efficiency', before: 5.3, after: 7.5 },
            { label: 'Consistency', before: 5.1, after: 7.2 },
          ],
          legend: { before: 'Old Partner Hub', after: 'New Partner Hub' },
        },
        {
          type: 'quotes',
          featured: shared.storeManagerQuote,
          others: [
            { text: '“Content is so easy to find, there is no guesswork.”', attribution: '— Partner' },
            { text: '“Easy to navigate to as my task is very front and center.”', attribution: '— Partner' },
            { text: '“It’s much more functional than the old Partner Hub.”', attribution: '— Partner' },
          ],
        },
      ],
    },
    {
      // Not in "Jump to" in the design, so it has no navLabel.
      id: 'next',
      label: '// what came next',
      title: 'Search came next',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: [
            'Search was one of the four problems partners named. The team replaced SharePoint’s default search with Elastic, a third-party search engine that met partners’ needs better.',
            'Based on research with partners, I created a roadmap to make top tasks easier to find through search and to add AI-generated answers to search results.',
          ],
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
              title: 'Keep the MVP focused',
              text: 'There’s no guarantee the budget continues after launch, so the first release has to fix the problems that matter most.',
            },
            {
              title: 'Talk feasibility early and often',
              text: 'Early conversations with the SharePoint development and IT teams about what the platform could do saved headaches later.',
            },
          ],
        },
      ],
    },
  ],
}

export const partnerHub: Project = {
  slug: 'partner-hub',
  teaser: {
    headline: shared.headline,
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
    stat: shared.mainStat.value,
    statLabel: shared.mainStat.label,
    headline: shared.headline,
    problem:
      '73% of partners said it was hard to find what they needed, and the site had to move to a new platform on a fixed deadline.',
    whatIDid:
      'I led UX strategy, rebuilt the sitemap around top tasks and designed the home screen, navigation and page templates.',
    result:
      'Usability rose from below the industry average to above it, and partner approval rose 48%.',
    trickyPart:
      'Moving every department’s content to a new platform on a fixed deadline, while also changing how it’s organized.',
    cta: 'See how usability went from 57 to 76',
    quickLook: {
      role: shared.role,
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
        value: shared.storeManagerQuote.text,
        note: shared.storeManagerQuote.attribution,
      },
    },
  },
  caseStudy,
}
