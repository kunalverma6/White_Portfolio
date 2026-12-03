import SectionHeader from './SectionHeader'
import FadeUp        from './FadeUp'
import StatBox       from './StatBox'
import { STATS }     from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="wrap">
      <SectionHeader num="01" label="About" />
      <div className="about-grid">

        {/* Left */}
        <div>
          <FadeUp>
            <h2 className="about-h">
              Building systems
              <em>that last.</em>
            </h2>
          </FadeUp>

          <FadeUp>
            <div className="about-summary-box">
              <p>
                "Full-stack engineer with 4+ years delivering scalable backend and web
                applications using .NET Core, React/Angular, AWS and Azure. Acts as the
                principal technical point of contact. Leads small teams, drives reliability,
                and ships secure, high-quality releases."
              </p>
            </div>
          </FadeUp>

          <FadeUp>
            <p className="about-p" style={{ marginTop: '24px' }}>
              I operate comfortably across every layer of the stack — from designing{' '}
              <strong>PostgreSQL schemas</strong> and building{' '}
              <strong>.NET Core microservices</strong>, to crafting reactive{' '}
              <strong>Angular</strong> frontends and deploying containerised workloads on{' '}
              <strong>Kubernetes &amp; AWS EKS</strong>.
            </p>
          </FadeUp>

          <FadeUp>
            <p className="about-p">
              Currently a <strong>Consultant (Asst. Manager) at Deloitte</strong>, where I serve
              as the primary technical liaison and have driven 200% improvement in event
              throughput via <strong>Apache Kafka</strong> restructuring.
            </p>
          </FadeUp>
        </div>

        {/* Right */}
        <div>
          <div className="stats-grid">
            {STATS.map(({ target, label }) => (
              <StatBox key={label} target={target} label={label} />
            ))}
          </div>
          <FadeUp>
            <div className="cert-box">
              <div className="cert-box-icon">★</div>
              <div>
                <div className="cert-box-title">AWS Certified</div>
                <div className="cert-box-sub">Solutions Architect — Associate · SAA-C03</div>
              </div>
            </div>
          </FadeUp>
        </div>

      </div>
    </section>
  )
}
