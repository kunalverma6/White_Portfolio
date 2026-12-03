import SectionHeader        from './SectionHeader'
import FadeUp               from './FadeUp'
import { STACK_CATEGORIES } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="wrap">
      <SectionHeader num="02" label="Tech Stack" />
      <div className="skills-grid">
        {STACK_CATEGORIES.map(({ label, tags }, i) => (
          <FadeUp key={label}>
            <div className="skill-card">
              <span className="skill-card-num">0{i + 1}</span>
              <div className="skill-cat">{label}</div>
              <div className="skill-tags">
                {tags.map(tag => (
                  <span key={tag} className="skill-tag">{tag}</span>
                ))}
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
