import type { CSSProperties } from 'react'
import type { Block, Decision, Figure, ListItem, Quote, Stat } from '../../content/caseStudyTypes'
import { Ratings, ScoreChart } from './Charts'
import { FigureRow } from './FigureRow'
import { ScanForm } from './ScanForm'
import { StatRow } from './StatRow'
import { Workflow } from './Workflow'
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
          <FigureRow figures={block.figures} layout={block.layout} separator={block.separator} />
          {block.caption && <p className="mono block-figures__caption">{block.caption}</p>}
        </div>
      )
    case 'textWithFigure':
      return <TextWithFigure paragraphs={block.paragraphs} figure={block.figure} />
    case 'stats':
      return <StatRow stats={block.stats} className={`block-stats block-stats--${block.spacing ?? 'normal'}`} />
    case 'numberedList':
      return <NumberedList items={block.items} titleWidth={block.titleWidth} />
    case 'steps':
      return <Steps items={block.items} />
    case 'decisions':
      return <Decisions items={block.items} />
    case 'outcome':
      return <Outcome paragraphs={block.paragraphs} stat={block.stat} spacing={block.spacing ?? 'normal'} />
    case 'scoreChart':
      return (
        <ScoreChart
          title={block.title}
          description={block.description}
          from={block.from}
          to={block.to}
          reference={block.reference}
          change={block.change}
          scale={block.scale}
          bands={block.bands}
        />
      )
    case 'ratings':
      return <Ratings title={block.title} rows={block.rows} legend={block.legend} />
    case 'quotes':
      return <Quotes featured={block.featured} others={block.others} />
    case 'workflow':
      return <Workflow stages={block.stages} caption={block.caption} />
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

function TextWithFigure({ paragraphs, figure }: { paragraphs: string[]; figure: Figure }) {
  return (
    <div className="text-with-figure">
      <div className="text-with-figure__text">
        <Paragraphs paragraphs={paragraphs} />
      </div>
      <FigureRow figures={[figure]} className="text-with-figure__figure" />
    </div>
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
          {decision.figures && <FigureRow figures={decision.figures} className="decision__figures" />}
          {decision.scanForm && <ScanForm form={decision.scanForm} />}
          {decision.caption && <p className="mono decision__caption">{decision.caption}</p>}
        </div>
      ))}
    </div>
  )
}

function Outcome({ paragraphs, stat, spacing }: { paragraphs: string[]; stat: Stat; spacing: 'normal' | 'tight' }) {
  return (
    <div className={`outcome outcome--${spacing}`}>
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

/** One large quote, then smaller ones side by side. */
function Quotes({ featured, others }: { featured: Quote; others: Quote[] }) {
  return (
    <div className="quotes">
      <QuoteView quote={featured} className="quote quote--featured" />
      {others.map((quote) => (
        <QuoteView key={quote.text} quote={quote} className="quote" />
      ))}
    </div>
  )
}

function QuoteView({ quote, className }: { quote: Quote; className: string }) {
  return (
    <figure className={className}>
      <blockquote className="quote__text">
        <p>{quote.text}</p>
      </blockquote>
      <figcaption className="mono quote__attribution">{quote.attribution}</figcaption>
    </figure>
  )
}
