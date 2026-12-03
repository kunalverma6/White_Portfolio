// export default function Hero({ onEnter, onLeave }) {
//   return (
//     <section id="hero" className="hero">
//       <div className="hero-rule"  aria-hidden="true" />
//       <div className="hero-rule2" aria-hidden="true" />

//       <div className="hero-cert-pill">
//         ★&nbsp;&nbsp;AWS Certified Solutions Architect — Associate (SAA-C03)
//       </div>

//       <div className="hero-eyebrow">
//         <span className="hero-eyebrow-line" />
//         Open to opportunities · Delhi, India
//       </div>

//       <div className="hero-name">
//         KUNAL Honey
//         <span className="hero-name-outline">VERMA</span>
//       </div>

//       <p className="hero-title">
//         Full Stack Engineer · 5+ years building scalable<br />
//         cloud-native systems across .NET, Angular &amp; AWS.
//       </p>

//        <div className="hero-cta">
//         <a  href="/KunalVerma_ProductCompanies.docx"
//           download="KunalVerma_ProductCompanies.docx" className="btn-dark" onMouseEnter={onEnter} onMouseLeave={onLeave}>
//           Download Resume
//         </a>
//         <a href="https://www.linkedin.com/in/kunal-verma-236149202/" className="btn-light" onMouseEnter={onEnter} onMouseLeave={onLeave}>
//           Get in Touch
//         </a>
//       </div>

//       {/* Right-side contact links */}
//       <div className="hero-aside">
//         {[
//           { icon: '✉', label: 'KunalVerma465@gmail.com', href: 'mailto:KunalVerma465@gmail.com' },
//           { icon: '☏', label: '+91 79828 92132',          href: 'tel:+917982892132' },
//           { icon: '⌥', label: 'LinkedIn Profile',         href: 'https://www.linkedin.com/in/kunal-verma-236149202/' },
//           { icon: '◈', label: 'GitHub Profile',           href: 'https://github.com/kunalverma6' },
//         ].map(({ icon, label, href }) => (
//           <a key={label} href={href} className="hero-contact-item" onMouseEnter={onEnter} onMouseLeave={onLeave}>
//             <span>{icon}</span>{label}
//           </a>
//         ))}
//       </div>

//       <div className="hero-scroll">
//         Scroll to explore
//         <span className="scroll-line" />
//       </div>

//       <div className="hero-bg-text" aria-hidden="true">KV</div>
//     </section>
//   )
// }
import { useEffect, useRef } from 'react'
import useReveal from '../hooks/useReveal'

export default function Hero({ onEnter, onLeave }) {
  const nameRef   = useRef(null)
  const [ref, visible] = useReveal(0.01)

  // Subtle parallax on the photo as user scrolls
  useEffect(() => {
    const photo = document.getElementById('hero-photo')
    if (!photo) return
    const onScroll = () => {
      photo.style.transform = `translateY(${window.scrollY * 0.25}px) scale(1.08)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="hero" className="hero-dennis" ref={ref}>

      {/* ── PHOTO BACKGROUND ──────────────────────────────── */}
      <div className="hero-dennis-photo-wrap">
        <img
          id="hero-photo"
          src="/kunal-photo.jpg"
          alt="Kunal Verma"
          className="hero-dennis-photo"
          onError={e => {
            // Fallback gradient if photo not added yet
            e.target.style.display = 'none'
            e.target.parentNode.style.background =
              'linear-gradient(135deg, #c8c4bc 0%, #a8a49c 100%)'
          }}
        />
        {/* Dark gradient overlay — heavier at bottom for name legibility */}
        <div className="hero-dennis-overlay" />
      </div>

      {/* ── NAV ROW (sits above photo) ─────────────────────── */}
      {/* Note: actual Navbar is fixed — this is decorative context only */}

      {/* ── TOP-RIGHT: Role label ──────────────────────────── */}
      <div className={`hero-dennis-role${visible ? ' vis' : ''}`}>
        <span className="hero-dennis-role-line">Full Stack</span>
        <span className="hero-dennis-role-line">Engineer</span>
      </div>

      {/* ── TOP-LEFT: AWS cert badge ───────────────────────── */}
      <div className={`hero-dennis-cert${visible ? ' vis' : ''}`}>
        <span className="hero-dennis-cert-star">★</span>
        AWS Certified · SAA-C03
      </div>

      {/* ── ARROW (like Dennis's ↘) ────────────────────────── */}
      <div className={`hero-dennis-arrow${visible ? ' vis' : ''}`}>↘</div>

      {/* ── BOTTOM-LEFT: Location pill ─────────────────────── */}
      <div className={`hero-dennis-location${visible ? ' vis' : ''}`}>
        <div className="hero-dennis-location-inner">
          <span className="hero-dennis-location-text">
            Based in<br />
            <strong>Delhi, India</strong>
          </span>
          <div className="hero-dennis-location-globe">
            {/* Spinning globe ring */}
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="15" stroke="rgba(255,255,255,.5)" strokeWidth="1"/>
              <ellipse cx="18" cy="18" rx="7" ry="15" stroke="rgba(255,255,255,.5)" strokeWidth="1"/>
              <line x1="3" y1="18" x2="33" y2="18" stroke="rgba(255,255,255,.5)" strokeWidth="1"/>
              <line x1="18" y1="3" x2="18" y2="33" stroke="rgba(255,255,255,.3)" strokeWidth="1"/>
            </svg>
          </div>
        </div>
      </div>

      {/* ── CTA BUTTONS — bottom right ─────────────────────── */}
      <div className={`hero-dennis-cta${visible ? ' vis' : ''}`}>
        <a
          href="#projects"
          className="hero-dennis-btn"
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
          onClick={e => {
            e.preventDefault()
            document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          View Work
        </a>
        <a
          href="mailto:KunalVerma465@gmail.com"
          className="hero-dennis-btn hero-dennis-btn-outline"
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
        >
          Hire Me
        </a>
        <a
          href="/KunalVerma_2.2.docx"
          download
          className="hero-dennis-btn hero-dennis-btn-outline"
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
        >
          ↓ Resume
        </a>
      </div>

      {/* ── OVERSIZED NAME — bleeds beyond bottom ──────────── */}
      <div className="hero-dennis-name-wrap" ref={nameRef}>
        <h1 className={`hero-dennis-name${visible ? ' vis' : ''}`}>
          <span className="hero-dennis-name-first">Kunal</span>
          <span className="hero-dennis-name-last">Verma</span>
        </h1>
      </div>

      {/* ── SCROLL HINT ────────────────────────────────────── */}
      <div className={`hero-dennis-scroll${visible ? ' vis' : ''}`}>
        <span>Scroll</span>
        <div className="hero-dennis-scroll-line" />
      </div>

    </section>
  )
}
