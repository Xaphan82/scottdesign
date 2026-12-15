/*
 * Everything about Eagle Prep in one place: its card on the home page, its teaser in the
 * "Next" link at the bottom of the case study before it, and its case study page.
 *
 * Text that appears in more than one of those places is written once, in `shared` below.
 * Change it there and every place that uses it updates.
 *
 * Text copied verbatim from 10-eagle-prep-desktop and 11-eagle-prep-mobile,
 * with Scott's later edits.
 */
import { commonSections } from '../caseStudyLabels.ts'
import type { CaseStudy } from '../caseStudyTypes.ts'
import type { ImageInfo, Project } from '../projectTypes.ts'

const shared = {
  /** Eyebrow above the title, the home card, and the "Next" teaser's tagline. */
  company: 'Digital Control Inc.',
  /** Case study title, home card headline and "Next" teaser. */
  headline: 'Cut device assembly time by 51% with one guided workflow.',
  role: 'UX designer and researcher from concept to handoff',
  /** The big number on the home card, and the first and closing stats on the case study. */
  mainStat: { value: '51%', label: 'Less assembly time' },
}

function image(file: string, alt: string, width: number, height: number): ImageInfo {
  return { src: `/images/eagle-prep/${file}`, alt, width, height }
}

const caseStudy: CaseStudy = {
  title: shared.headline,
  intro:
    'I redesigned the software Digital Control uses to set up, test and configure its flagship device in manufacturing, turning a flat list of 15 functions into a three-step process with real-time scan feedback.',
  narrowIntro: true,
  heroFigures: [
    {
      image: image(
        'assembly-setup.png',
        'The redesigned Assembly setup screen, with a three-step progress bar and fields for serial number and MAC addresses',
        1203,
        808,
      ),
      caption: 'Step 1 of 3, Assembly setup',
      width: 980,
      mat: 24,
    },
  ],
  atAGlance: [
    { label: 'Role', value: shared.role },
    { label: 'Team', value: 'Product managers, engineers, software QA' },
    { label: 'Timeline', value: '6-month MVP, 2019–2020' },
    { label: 'Tools', value: 'Sketch, InVision, Adobe InDesign' },
  ],
  stats: [
    shared.mainStat,
    { value: '15 → 3', label: 'Unordered functions to guided steps' },
    { value: '3', label: 'Departments using one workflow' },
  ],
  statMinWidth: 200,
  inShort: [
    {
      lead: 'Problem.',
      text: 'Three departments shared one tool with 15 unordered functions and error messages that explained little.',
    },
    {
      lead: 'Approach.',
      text: 'Interviews and a day on the floor with each department, then a shared map of who does what, and in what order.',
    },
    {
      lead: 'Result.',
      text: 'A guided three-step workflow built for bar code scanners, and 51% less assembly time.',
    },
  ],
  sections: [
    {
      ...commonSections.problem,
      title: 'Fifteen buttons and no workflow',
      blocks: [
        {
          type: 'textWithFigure',
          paragraphs: [
            'Developers built the original setup tool. It did its job, but it was one long list of 15 functions, each separate from the others, in no particular order.',
            'Each department had to know which buttons were theirs and remember the order to use them. Nothing showed where a device was in the build.',
            'When an input or step failed, the app reported the failure with little or no explanation.',
          ],
          figure: {
            image: image('original-app.webp', 'The original Eagle Prep app: a single list of 15 function buttons', 338, 524),
            caption: 'Before: the original app',
            width: 260,
            grow: true,
            mat: 16,
          },
        },
      ],
    },
    {
      id: 'research',
      navLabel: 'Research',
      label: '// what I learned',
      title: 'Interviews and shadowing on the floor',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: [
            'I interviewed managers and employees in assembly, quality assurance and customer support, then spent a full day observing one person in each department.',
          ],
        },
        {
          type: 'numberedList',
          titleWidth: 300,
          items: [
            {
              title: 'Builds happen in batches',
              text: 'Assemblers build at least five units at a time, so every repeated action is multiplied. Automation matters.',
            },
            {
              title: 'Scanners, not keyboards',
              text: 'Most data is entered with a bar code scanner. Every input screen had to be built for scanning.',
            },
            {
              title: 'Unclear steps cause errors',
              text: "When steps and responsibilities weren’t clear, the result was mistakes and extra training.",
            },
            {
              title: 'Made to work, not to test or repair',
              text: 'Quality assurance and customer support were frustrated by products built to work, but not to be tested or repaired.',
            },
          ],
        },
      ],
    },
    {
      id: 'workflow',
      navLabel: 'Workflow',
      label: '// the workflow',
      title: 'Three steps, each with a clear owner',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: [
            'Each department mapped the features they used on sticky notes, then connected them in the order they used them. A company-wide workflow emerged: three core steps, each broken into sub-steps.',
          ],
        },
        {
          type: 'figures',
          figures: [
            {
              image: image(
                'workflow-sticky-notes.webp',
                "Sticky notes arranged in columns, mapping each department’s steps in sequence",
                830,
                403,
              ),
              width: 400,
              grow: true,
            },
            {
              image: image(
                'feature-usage-sticky-notes.webp',
                'Printed screens of the original app annotated with sticky notes about feature use',
                821,
                399,
              ),
              width: 400,
              grow: true,
            },
          ],
          caption: 'Mapping exercises with each department',
        },
        {
          type: 'workflow',
          stages: [
            {
              owner: 'Assembly',
              title: 'Assembly setup',
              steps: [
                'Scan serial number',
                'Scan Ethernet, Wi-Fi and Bluetooth MACs',
                'Enter main board revision',
                'Automated device setup',
              ],
              outcome: {
                kind: 'error',
                shortCondition: 'scan error',
                condition: 'If a scan errors',
                lead: 'Bad scan:',
                text: 'explains the problem and shows the correct format',
              },
            },
            {
              owner: 'Quality assurance',
              title: 'Finished goods testing',
              steps: ['Run self test', 'Run manufacturing test', 'Review test results'],
              outcome: {
                kind: 'error',
                shortCondition: 'fails',
                condition: 'If a test fails',
                lead: 'Failed test:',
                text: 'clearly explains the problem and steps to take',
              },
            },
            {
              owner: 'Device configuration',
              title: 'Configuration',
              steps: ['Install licenses', 'Edit configuration', 'Update software and firmware', 'Lock device'],
              outcome: {
                kind: 'success',
                shortCondition: 'complete',
                condition: 'When complete',
                lead: 'Shipped:',
                text: 'product is locked and on its way to the customer',
              },
            },
          ],
          caption:
            'Every step has an owner and a next step. Failures explain themselves; success ends with a locked, shipped unit.',
        },
      ],
    },
    {
      ...commonSections.decisions,
      title: 'Designed for the factory floor',
      blocks: [
        {
          type: 'decisions',
          items: [
            {
              title: 'Guide each step instead of listing every function',
              paragraphs: [
                'The new app walks a device through Assembly setup, Finished goods testing and Configuration, with a progress bar showing where it is. Repeated actions run automatically, so assemblers building five units at a time no longer click through each one in order.',
              ],
              figures: [
                {
                  image: image(
                    'assembly-setup.png',
                    'Assembly setup screen with the three-step progress bar at the top',
                    1203,
                    808,
                  ),
                  width: '88%',
                  mat: 24,
                },
              ],
              caption: 'The progress bar keeps every unit’s place in the build visible',
            },
            {
              title: 'Make scanning the main input, with instant feedback',
              paragraphs: [
                'Every input screen was built for bar code scanners. Each scan is checked as it happens and the cursor moves to the next field on its own. When a scan is wrong, the app explains the problem and shows the correct format. The original app only reported a failure.',
              ],
              scanForm: {
                title: 'Assembly setup',
                fields: [
                  { label: 'Serial number', value: '90001102', state: 'valid' },
                  { label: 'Ethernet MAC address', value: '00:1B:63:84:45:E6', state: 'valid' },
                  {
                    label: 'Wi-Fi MAC address',
                    value: '001B638445E7',
                    state: 'error',
                    message:
                      "This isn’t a valid MAC address. Use six pairs separated by colons, for example 00:1B:63:84:45:E7.",
                  },
                  { label: 'Bluetooth MAC address', value: 'Waiting for scan…', state: 'waiting' },
                ],
              },
              caption: 'A bad scan says what is wrong and how to fix it',
            },
            {
              title: 'Group the tools each department needs after assembly',
              paragraphs: [
                'After assembly, the remaining tools are grouped by purpose (Advanced, Configuration, Testing, and Software and firmware) instead of one long list, so quality assurance and customer support can go straight to what they need.',
              ],
              figures: [
                {
                  image: image(
                    'post-assembly-menu.png',
                    'The redesigned post-assembly menu, with tools grouped under Advanced, Configuration, Testing, and Software and firmware',
                    1224,
                    722,
                  ),
                  width: '88%',
                  mat: 24,
                },
              ],
              caption: 'Post-assembly menu',
            },
          ],
        },
      ],
    },
    {
      id: 'engineering',
      navLabel: 'Engineering lens',
      label: '// engineering lens',
      title: 'Where 13 years as a developer changed the result',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: [
            'This was my first product design project after 13 years as a software developer. I wrote design specifications the developers could build from directly, including how each scanned field is checked and what each error says.',
            'Knowing how the software would be built helped me design automation the team could ship on a tight hardware timeline.',
          ],
        },
      ],
    },
    {
      ...commonSections.outcome,
      title: 'Faster builds, clearer ownership',
      blocks: [
        {
          type: 'outcome',
          spacing: 'tight',
          paragraphs: [
            'Assembly time dropped by 51%. The final design exceeded its usability requirements and improved productivity for every department involved.',
            'I worked with visual designers on the final look and handed the developers comprehensive design specifications.',
          ],
          stat: shared.mainStat,
        },
      ],
    },
    {
      id: 'reflection',
      navLabel: "What I’d do today",
      label: "// what I’d do today",
      title: 'Taking it further',
      blocks: [
        {
          type: 'paragraphs',
          paragraphs: ["With what I’ve learned since, here’s what I’d add now:"],
        },
        {
          type: 'numberedList',
          titleWidth: 300,
          items: [
            {
              title: 'A history for every unit',
              text: 'Who did each step, when, and with what result, so any device can be traced from assembly to customer.',
            },
            {
              title: 'A clear path for failed units',
              text: 'From a failed test to rework to retest, with the reason recorded at each step.',
            },
            {
              title: 'A view of the whole batch',
              text: "Assemblers build five or more at a time, so show every unit’s progress side by side.",
            },
            {
              title: 'Measure errors, not just time',
              text: 'Track bad scans and rework alongside assembly time to see where the process still breaks.',
            },
          ],
        },
      ],
    },
  ],
}

export const eaglePrep: Project = {
  slug: 'eagle-prep',
  teaser: {
    headline: shared.headline,
    tagline: `${shared.company} · manufacturing software`,
  },
  name: 'Eagle Prep',
  company: shared.company,
  card: {
    image: {
      src: '/images/eagle-prep/assembly-setup.png',
      alt: 'The redesigned Eagle Prep Assembly setup screen, with a three-step progress bar',
      width: 1203,
      height: 808,
    },
    imageStyle: 'matted',
    stat: shared.mainStat.value,
    statLabel: shared.mainStat.label,
    headline: shared.headline,
    problem:
      'Three departments shared a manufacturing tool with 15 unordered functions and unexplained failures.',
    whatIDid:
      "I mapped each department’s steps and designed a three-step workflow built for bar code scanners.",
    result: 'Assembly time dropped by 51%, and every scan error now explains how to fix it.',
    trickyPart:
      'Assemblers build five units at a time with a scanner in hand, so every extra click is multiplied.',
    cta: 'See the workflow behind 51%',
    quickLook: {
      role: shared.role,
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
  caseStudy,
}
