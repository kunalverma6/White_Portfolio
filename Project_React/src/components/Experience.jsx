import SectionHeader from './SectionHeader'
import FadeUp        from './FadeUp'
import { EXPERIENCE } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="wrap">
      <SectionHeader num="03" label="Experience" />

      {EXPERIENCE.map((job) => (
        <FadeUp key={job.company}>
          <div className="exp-item">
            {/* Left */}
            <div>
              <div className="exp-y">{job.period}</div>
              <div className="exp-co">{job.company}</div>
              {job.current && <div className="exp-now">Current</div>}
            </div>

            {/* Right */}
            <div>
              <div className="exp-role">
                {job.role}
                <br />
                <span className="exp-sub">{job.sub}</span>
              </div>
              <ul className="exp-bullets">
                {job.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <div className="exp-tags">
                {job.tags.map(tag => (
                  <span key={tag} className="exp-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>
      ))}
    </section>
  )
}
