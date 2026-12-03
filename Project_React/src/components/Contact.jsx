import SectionHeader    from './SectionHeader'
import FadeUp           from './FadeUp'
import { CONTACT_LINKS } from '../data/portfolio'

export default function Contact({ onEnter, onLeave }) {
  return (
    <section id="contact" className="wrap">
      <SectionHeader num="06" label="Contact" />

      <FadeUp>
        <h2 className="contact-h">
          LET'S
          <span>BUILD</span>
          TOGETHER
        </h2>
      </FadeUp>

      <FadeUp>
        <p className="contact-sub">
          Open to senior engineering roles, consulting work, and interesting
          technical challenges. Based in Delhi, India.
        </p>
      </FadeUp>

      <FadeUp>
        <a
          href="mailto:KunalVerma465@gmail.com"
          className="contact-email"
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
        >
          KunalVerma465@gmail.com
        </a>
      </FadeUp>

      <FadeUp>
        <div className="contact-links">
          {CONTACT_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="c-link"
              onMouseEnter={onEnter}
              onMouseLeave={onLeave}
            >
              {label}
            </a>
          ))}
        </div>
      </FadeUp>

      <FadeUp>
        <p className="contact-meta">Delhi, India · English &amp; Hindi</p>
      </FadeUp>
    </section>
  )
}
