import { anchors, footer, site } from '../content/site'
import { ContactLinks } from './ContactLinks'
import './SiteFooter.css'

/**
 * Contact footer on every page. "Get in touch" in the header scrolls here (id="contact").
 */
export function SiteFooter() {
  return (
    <footer id={anchors.contact} className="site-footer">
      <p className="mono site-footer__label">{footer.label}</p>
      <p className="site-footer__headline">{footer.headline}</p>

      <ContactLinks className="site-footer__links" />

      <div className="site-footer__meta">
        <p className="mono">{footer.credit}</p>
        <p className="mono">{site.location}</p>
      </div>
    </footer>
  )
}
