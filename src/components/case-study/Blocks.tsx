import type { CSSProperties } from 'react'
import type { Block, Decision, ListItem, Stat } from '../../content/caseStudyTypes'
import { FigureRow } from './FigureRow'
import './Blocks.css'

/** Two-digit number: 1 → "01". */
const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Draws one block of a case study section. The `switch` picks the component for the
 * block's `type`. TypeScript knows which fields each type has, so `block.items` is only
 * allowed where that block type actually has items.
 */
export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'paragraphs':
      return <Paragraphs paragraphs={block.paragraphs} />
    case 'figures':
      return (
        <div className={`block-figures block-figures--${block.spacing ?? 'normal'}`}>
          <FigureRow figures={block.figures} />
          {block.caption && <p className="mono block-figures__caption">{block.caption}</p>}
        </div>
      )
    case 'numberedList':
      return <NumberedList items={block.items} titleWidth={block.titleWidth} />
    case 'steps':
      return <Steps items={block.items} />
    case 'decisions':
      return <Decisions items={block.items} />
    case 'outcome':
      return <Outcome paragraphs={block.paragraphs} stat={block.stat} />
  }
}

function Paragraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <>
      {paragraphs.map((text) => (
        <p key={text} className="body-text">
          {text}
        </p>
      ))}
    </>
  )
}

function NumberedList({ items, titleWidth = 280 }: { items: ListItem[]; titleWidth?: number }) {
  // A CSS variable carries the title column width from the content file into the stylesheet.
  const style = { '--title-width': `${titleWidth}px` } as CSSProperties

  return (
    <ol className="numbered-list" style={style}>
      {items.map((item, index) => (
        <li key={item.title} className="numbered-list__item">
          <span className="mono numbered-list__number">{pad(index + 1)}</span>
          <span className="numbered-list__title">{item.title}</span>
          <span className="numbered-list__text">{item.text}</span>
        </li>
      ))}
    </ol>
  )
}

function Steps({ items }: { items: ListItem[] }) {
  return (
    <ol className="steps">
      {items.map((item, index) => (
        <li key={item.title} className="steps__item">
          <p className="mono steps__number">{pad(index + 1)}</p>
          <p className="steps__title">{item.title}</p>
          <p className="steps__text">{item.text}</p>
        </li>
      ))}
    </ol>
  )
}

function Decisions({ items }: { items: Decision[] }) {
  return (
    <div className="decisions">
      {items.map((decision, index) => (
        <div key={decision.title} className="decision">
          <p className="mono decision__label">Decision {pad(index + 1)}</p>
          <h3 className="decision__title">{decision.title}</h3>
          <Paragraphs paragraphs={decision.paragraphs} />
          {decision.figures.length > 0 && <FigureRow figures={decision.figures} className="decision__figures" />}
        </div>
      ))}
    </div>
  )
}

function Outcome({ paragraphs, stat }: { paragraphs: string[]; stat: Stat }) {
  return (
    <div className="outcome">
      <div className="outcome__text">
        <Paragraphs paragraphs={paragraphs} />
      </div>
      <div className="outcome__stat">
        <p className="outcome__value">{stat.value}</p>
        <p className="mono outcome__label">{stat.label}</p>
      </div>
    </div>
  )
}
