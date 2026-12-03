import SectionHeader from './SectionHeader'
import FadeUp        from './FadeUp'
import { PROJECTS }  from '../data/portfolio'

export default function Projects({ onEnter, onLeave }) {
  return (
    <section id="projects" className="wrap">
      <SectionHeader num="04" label="Projects" />
      <div className="proj-grid">
        {PROJECTS.map((p) => (
          <FadeUp key={p.num}>
            <div className={`proj-card${p.featured ? ' wide' : ''}`}>
              <div>
                <div className="proj-num">{p.num}</div>
                <div className="proj-title">{p.title}</div>
                <p className="proj-desc">{p.desc}</p>
                <div className="proj-team">
                  Team · <span>{p.team}</span>
                </div>
                <div className="proj-stack">
                  {p.stack.map((s) => (
                    <span key={s} className="proj-stack-tag">{s}</span>
                  ))}
                </div>
                <a
                  href={p.link}
                  className="proj-link"
                  onMouseEnter={onEnter}
                  onMouseLeave={onLeave}
                >
                  View Details
                </a>
              </div>
              {p.featured && (
                <div style={{ paddingTop: '16px' }}>
                  <div className="proj-icon-box">{p.icon}</div>
                </div>
              )}
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
