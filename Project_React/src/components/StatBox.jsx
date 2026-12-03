import useCountUp from '../hooks/useCountUp'

export default function StatBox({ target, label }) {
  const [ref, count, done] = useCountUp(target)
  return (
    <div className="stat-box" ref={ref}>
      <div className="stat-n">{count}{done ? '+' : ''}</div>
      <div className="stat-l">{label}</div>
    </div>
  )
}
