import SectionHeader from './SectionHeader'
import FadeUp        from './FadeUp'

const DEGREES = [
  {
    degree: 'Master of Computer Applications',
    school: 'Indira Gandhi National Open University · IGNOU',
    year:   '2021 — 2025',
  },
  {
    degree: 'Bachelor of Computer Applications',
    school: 'Indira Gandhi National Open University · IGNOU',
    year:   '2017 — 2021',
  },
]

export default function Education() {
  return (
    <section id="education" className="wrap">
      <SectionHeader num="05" label="Education" />
      <div className="edu-grid">
        {DEGREES.map(({ degree, school, year }) => (
          <FadeUp key={degree}>
            <div className="edu-card">
              <div className="edu-degree">{degree}</div>
              <div className="edu-school">{school}</div>
              <div className="edu-year">{year}</div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
