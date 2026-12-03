import { MARQUEE_SKILLS } from '../data/portfolio'

const doubled = [...MARQUEE_SKILLS, ...MARQUEE_SKILLS]

export default function Marquee() {
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {doubled.map((skill, i) => (
          <span key={i} className={skill === '·' ? 'dot' : ''}>
            {skill}
            {i < doubled.length - 1 && <span className="dot"> · </span>}
          </span>
        ))}
      </div>
    </div>
  )
}
