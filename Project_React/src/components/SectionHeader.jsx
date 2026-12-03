export default function SectionHeader({ num, label }) {
  return (
    <div className="sec-header">
      <span className="sec-num">{num}</span>
      <div className="sec-line" />
      <span className="sec-label">{label}</span>
    </div>
  )
}
