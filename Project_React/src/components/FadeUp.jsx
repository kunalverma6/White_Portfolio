import useReveal from '../hooks/useReveal'

export default function FadeUp({ children, className = '' }) {
  const [ref, visible] = useReveal()
  return (
    <div ref={ref} className={`fade-up${visible ? ' vis' : ''} ${className}`}>
      {children}
    </div>
  )
}
