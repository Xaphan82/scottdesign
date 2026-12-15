import { anchors, footer, linkText, site } from '../content/site'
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
        <p className="mono">
          {footer.credit}{' '}
          {/* Opens in a new tab, but without the ↗ arrow other new-tab links show (Scott's call).
              tap-area: an invisible 44px box around the small link, for fingers. */}
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noopener"
            aria-label={linkText.githubLabel}
            className="site-footer__code-link tap-area"
          >
            {linkText.github}
          </a>
        </p>
        <p className="mono">{site.location}</p>
      </div>
    </footer>
  )
}
