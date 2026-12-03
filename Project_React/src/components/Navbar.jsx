import { useState, useEffect } from 'react'
import { navigate } from '../App'

const NAV_LINKS = [
  { href: '#about',      label: 'About'     },
  { href: '#skills',     label: 'Stack'     },
  { href: '#experience', label: 'Work'      },
  { href: '#projects',   label: 'Projects'  },
  { href: '#education',  label: 'Education' },
  { href: '#contact',    label: 'Contact'   },
]

export default function Navbar({ onEnter, onLeave }) {
  const [active, setActive] = useState('')
  const [menuOpen, setMenu]     = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => {
      const sections = document.querySelectorAll('section[id]')
      let cur = ''
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 180) cur = s.id })
      setActive(cur)
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

    // Close mobile menu on desktop resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenu(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const goToDashboard = (e) => {
    e.preventDefault()
    setMenu(false)
    navigate('/dashboard')
  }

  const handleScrollLink = (e, href) => {
    e.preventDefault()
    setMenu(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="nav">
      <a href="#" className="nav-logo" onMouseEnter={onEnter} onMouseLeave={onLeave}>
          KUNAL VERMA<span className="nav-badge">Software Engineer</span>
      </a>
       {/* Desktop links */}
        <ul className="nav-links">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={active === href.slice(1) ? 'active' : ''}
                onMouseEnter={onEnter}
                onMouseLeave={onLeave}
                onClick={(e) => handleScrollLink(e, href)}
              >
                {label}
              </a>
            </li>
          ))}

          {/* Dashboard — always last, styled differently */}
          <li>
            <a
              href="/dashboard"
              className="nav-dash-link"
              onClick={goToDashboard}
              onMouseEnter={onEnter}
              onMouseLeave={onLeave}
              title="Analytics Dashboard"
            >
              <span className="nav-dash-dot" />
              Dashboard
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className={`nav-burger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenu(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
    </nav>
  )
}
// import { useState, useEffect } from 'react'
// import { navigate } from '../App'

// const LINKS = [
//   { href: '#about',      label: 'About' },
//   { href: '#skills',     label: 'Stack' },
//   { href: '#experience', label: 'Work' },
//   { href: '#projects',   label: 'Projects' },
//   { href: '#education',  label: 'Education' },
//   { href: '#contact',    label: 'Contact' },
// ]

// export default function Navbar({ onEnter, onLeave }) {
//   const [active, setActive] = useState('')

//   useEffect(() => {
//     const handler = () => {
//       const sections = document.querySelectorAll('section[id]')
//       let cur = ''
//       sections.forEach(s => { if (window.scrollY >= s.offsetTop - 180) cur = s.id })
//       setActive(cur)
//     }
//     window.addEventListener('scroll', handler, { passive: true })
//     return () => window.removeEventListener('scroll', handler)
//   }, [])

//   return (
//     <nav className="nav">
//       <a href="#" className="nav-logo" onMouseEnter={onEnter} onMouseLeave={onLeave}>
//           KUNAL VERMA<span className="nav-badge">Software Engineer</span>
//       </a>
//       <ul className="nav-links">
//         {LINKS.map(({ href, label }) => (
//           <li key={href}>
//             <a
//               href={href}
//               className={active === href.slice(1) ? 'active' : ''}
//               onMouseEnter={onEnter}
//               onMouseLeave={onLeave}
//             >
//               {label}
//             </a>
//           </li>
//         ))}
//       </ul>
//     </nav>
//   )
// }
