import { howIWork } from '../../content/home'
import { SectionHeading } from '../SectionHeading'
import './HowIWork.css'

/** "A designer who speaks engineering": three numbered principles. */
export function HowIWork() {
  return (
    <section id="how-i-work" className="home-section how-i-work" aria-labelledby="how-i-work-title">
      <SectionHeading id="how-i-work-title" label={howIWork.label} title={howIWork.title} />
      <ol className="how-i-work__list">
        {howIWork.items.map((item, index) => (
          <li key={item.title} className="how-i-work__item">
            <span className="mono how-i-work__number">{String(index + 1).padStart(2, '0')}</span>
            <span className="how-i-work__title">{item.title}</span>
            <span className="how-i-work__text">{item.text}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
