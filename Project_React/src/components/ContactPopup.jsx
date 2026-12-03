import { useState, useEffect } from 'react'

const WORKER_URL = import.meta.env.VITE_WORKER_URL || 'https://your-worker.workers.dev'

export default function ContactPopup() {
  const [show, setShow]         = useState(false)
  const [mode, setMode]         = useState(null)   // 'hire' | 'touch'
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [form, setForm]         = useState({ name: '', email: '', message: '' })

  // Show popup after 4 seconds — only once per session
  useEffect(() => {
    if (sessionStorage.getItem('popup_seen')) return
    const t = setTimeout(() => setShow(true), 4000)
    return () => clearTimeout(t)
  }, [])

  const close = () => {
    setShow(false)
    sessionStorage.setItem('popup_seen', '1')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    setLoading(true)
    try {
      await fetch(`${WORKER_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type: mode }),
      })
      setSubmitted(true)
      sessionStorage.setItem('popup_seen', '1')
    } catch {
      // fail silently — still mark done
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  if (!show) return null

  return (
    <>
      {/* Backdrop */}
      <div className="popup-backdrop" onClick={close} />

      {/* Modal */}
      <div className="popup-box" role="dialog" aria-modal="true">
        {/* Close */}
        <button className="popup-close" onClick={close} aria-label="Close">✕</button>

        {!mode && !submitted && (
          <div className="popup-intro">
            <div className="popup-eyebrow">👋 Hey there</div>
            <h2 className="popup-heading">Let's connect</h2>
            <p className="popup-sub">
              I'm open to exciting engineering opportunities and collaborations.
              What brings you here?
            </p>
            <div className="popup-btn-row">
              <button
                className="popup-btn popup-btn-dark"
                onClick={() => setMode('hire')}
              >
                🚀 Hire Me
              </button>
              <button
                className="popup-btn popup-btn-light"
                onClick={() => setMode('touch')}
              >
                ✉ Stay in Touch
              </button>
            </div>
            <button className="popup-skip" onClick={close}>
              Maybe later
            </button>
          </div>
        )}

        {mode && !submitted && (
          <form className="popup-form" onSubmit={handleSubmit}>
            <div className="popup-eyebrow">
              {mode === 'hire' ? '🚀 Hire Me' : '✉ Stay in Touch'}
            </div>
            <h2 className="popup-heading">
              {mode === 'hire' ? 'Tell me about the role' : 'Drop your details'}
            </h2>

            <div className="popup-field">
              <label className="popup-label">Your Name *</label>
              <input
                className="popup-input"
                type="text"
                placeholder="John Smith"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                required
                autoFocus
              />
            </div>

            <div className="popup-field">
              <label className="popup-label">Email Address *</label>
              <input
                className="popup-input"
                type="email"
                placeholder="john@company.com"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
              />
            </div>

            <div className="popup-field">
              <label className="popup-label">
                {mode === 'hire' ? 'Role / Company (optional)' : 'Message (optional)'}
              </label>
              <textarea
                className="popup-input popup-textarea"
                placeholder={
                  mode === 'hire'
                    ? 'Senior Engineer at Acme Corp...'
                    : 'Just wanted to say hi...'
                }
                rows={3}
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              />
            </div>

            <div className="popup-btn-row">
              <button
                type="submit"
                className="popup-btn popup-btn-dark"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send →'}
              </button>
              <button
                type="button"
                className="popup-btn popup-btn-ghost"
                onClick={() => setMode(null)}
              >
                ← Back
              </button>
            </div>

            <p className="popup-privacy">
              Your info is only used to respond to you. No spam, ever.
            </p>
          </form>
        )}

        {submitted && (
          <div className="popup-success">
            <div className="popup-success-icon">✓</div>
            <h2 className="popup-heading">Got it, thank you!</h2>
            <p className="popup-sub">
              I'll get back to you at <strong>{form.email}</strong> shortly.
            </p>
            <button className="popup-btn popup-btn-dark" onClick={close}>
              Close
            </button>
          </div>
        )}
      </div>
    </>
  )
}
