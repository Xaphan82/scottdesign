import { hero } from '../../content/home'
import { ContactLinks } from '../ContactLinks'
import './Hero.css'

/** Top of the home page: availability, headline, intro and contact links. */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <p className="mono hero__status">
        <span className="hero__status-dot" aria-hidden="true" />
        {hero.status}
      </p>
      <h1 id="hero-title" className="hero__title">
        {hero.headline.before}
        <span className="hero__highlight">{hero.headline.highlight}</span>
        {hero.headline.after}
      </h1>
      <p className="hero__intro">{hero.intro}</p>
      <ContactLinks className="hero__links" />
    </section>
  )
}
