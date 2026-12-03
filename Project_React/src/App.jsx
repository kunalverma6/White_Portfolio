import { useEffect, useState }  from 'react'
import useCursor                from './hooks/useCursor'
import useVisitorTracker        from './hooks/useVisitorTracker'
import Navbar                   from './components/Navbar'
import Hero                     from './components/Hero'
import Marquee                  from './components/Marquee'
import About                    from './components/About'
import Skills                   from './components/Skills'
import Experience               from './components/Experience'
import Projects                 from './components/Projects'
import Education                from './components/Education'
import Contact                  from './components/Contact'
import ContactPopup             from './components/ContactPopup'
import Dashboard                from './pages/Dashboard'

// Helper — navigate without full page reload
export function navigate(to) {
  window.history.pushState({}, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}
export default function App() {
  const { curRef, ringRef, onEnter, onLeave } = useCursor()
  useVisitorTracker()

  // Simple client-side routing — no react-router needed
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const handler = () => setPath(window.location.pathname)
    window.addEventListener('popstate', handler)
    return () => window.removeEventListener('popstate', handler)
  }, [])

  // Dashboard route — hidden, not in nav
  if (path === '/dashboard') {
    return <Dashboard />
  }

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="cur"       ref={curRef}  aria-hidden="true" />
      <div className="cur-ring"  ref={ringRef} aria-hidden="true" />

      <Navbar     onEnter={onEnter} onLeave={onLeave} />
      <Hero       onEnter={onEnter} onLeave={onLeave} />
      <Marquee />
      <About />
      <Skills />
      <Experience />
      <Projects   onEnter={onEnter} onLeave={onLeave} />
      <Education />
      <Contact    onEnter={onEnter} onLeave={onLeave} />

      <footer className="footer">
        <span>© 2026 Kunal Verma</span>
        <span>Senior Full Stack Engineer · AWS SAA-C03</span>
        <span>Delhi, India</span>
      </footer>

      {/* Popup — appears after 4s */}
      <ContactPopup />
    </>
  )
}
