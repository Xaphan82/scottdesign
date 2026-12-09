import { moreWork } from '../../content/home'
import { SectionHeading } from '../SectionHeading'
import './MoreProjects.css'

/** Four smaller projects. Information only: no links, no arrows (decided). */
export function MoreProjects() {
  return (
    <section className="home-section more-projects" aria-labelledby="more-projects-title">
      <SectionHeading id="more-projects-title" label={moreWork.label} title={moreWork.title} />
      <ul className="more-projects__list">
        {moreWork.items.map((item) => (
          <li key={item.name} className="more-projects__row">
            <span className="more-projects__name">{item.name}</span>
            <span className="more-projects__context">{item.context}</span>
            <span className="more-projects__result">{item.result}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
