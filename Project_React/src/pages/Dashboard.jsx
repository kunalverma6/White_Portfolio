import { useState, useEffect } from 'react'

const WORKER_URL = import.meta.env.VITE_WORKER_URL || 'https://your-worker.workers.dev'
const DASH_PASS  = import.meta.env.VITE_DASHBOARD_PASSWORD || 'Kunal@2000'

export default function Dashboard() {
  const [authed,   setAuthed]   = useState(false)
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [data,     setData]     = useState(null)
  const [loading,  setLoading]  = useState(false)
  const [tab,      setTab]      = useState('overview') // overview | visits | contacts

  const login = (e) => {
    e.preventDefault()
    if (password === DASH_PASS) {
      setAuthed(true)
      setError('')
    } else {
      setError('Incorrect password')
    }
  }

  useEffect(() => {
    if (!authed) return
    const load = async () => {
      setLoading(true)
      try {
        const res = await fetch(`${WORKER_URL}/api/dashboard`, {
          headers: { 'x-dash-key': DASH_PASS },
        })
        const json = await res.json()
        setData(json)
      } catch {
        setData({ error: 'Failed to load data. Check Worker URL.' })
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [authed])

  // ── LOGIN SCREEN ────────────────────────────────────────────
  if (!authed) {
    return (
      <div className="dash-login-wrap">
        <div className="dash-login-box">
          <div className="dash-login-logo">KV</div>
          <h1 className="dash-login-title">Dashboard</h1>
          <p className="dash-login-sub">Portfolio analytics &amp; contacts</p>
          <form onSubmit={login} className="dash-login-form">
            <input
              type="password"
              className="dash-input"
              placeholder="Enter password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoFocus
            />
            {error && <p className="dash-error">{error}</p>}
            <button type="submit" className="dash-btn-primary">
              Enter Dashboard →
            </button>
          </form>
        </div>
      </div>
    )
  }

  // ── LOADING ──────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="dash-loading">
        <div className="dash-spinner" />
        <p>Loading analytics...</p>
      </div>
    )
  }

  // ── ERROR ────────────────────────────────────────────────────
  if (data?.error) {
    return (
      <div className="dash-loading">
        <p style={{ color: 'var(--gray-5)' }}>{data.error}</p>
      </div>
    )
  }

  const visits   = data?.visits   || []
  const contacts = data?.contacts || []

  // Derived stats
  const totalVisits    = visits.length
  const uniqueIPs      = new Set(visits.map(v => v.ip)).size
  const todayVisits    = visits.filter(v => v.ts?.startsWith(new Date().toISOString().slice(0, 10))).length
  const totalContacts  = contacts.length
  const hireCount      = contacts.filter(c => c.type === 'hire').length
  const touchCount     = contacts.filter(c => c.type === 'touch').length

  const countBy = (arr, key) => arr.reduce((acc, v) => {
    acc[v[key]] = (acc[v[key]] || 0) + 1
    return acc
  }, {})

  const topCountries = Object.entries(countBy(visits, 'country'))
    .sort((a, b) => b[1] - a[1]).slice(0, 5)
  const topDevices   = Object.entries(countBy(visits, 'device'))
    .sort((a, b) => b[1] - a[1]).slice(0, 4)
  const topBrowsers  = Object.entries(countBy(visits, 'browser'))
    .sort((a, b) => b[1] - a[1]).slice(0, 4)

  return (
    <div className="dash-wrap">

      {/* Header */}
      <div className="dash-header">
        <div>
          <div className="dash-header-logo">KV · Dashboard</div>
          <div className="dash-header-sub">Portfolio Analytics</div>
        </div>
        <div className="dash-tabs">
          {['overview', 'visits', 'contacts'].map(t => (
            <button
              key={t}
              className={`dash-tab${tab === t ? ' active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <button className="dash-logout" onClick={() => setAuthed(false)}>
          Logout
        </button>
      </div>

      {/* ── OVERVIEW ────────────────────────────────────────── */}
      {tab === 'overview' && (
        <div className="dash-content">

          {/* Stat cards */}
          <div className="dash-stat-grid">
            {[
              { label: 'Total Visits',    value: totalVisits },
              { label: 'Unique Visitors', value: uniqueIPs },
              { label: 'Today',           value: todayVisits },
              { label: 'Contacts',        value: totalContacts },
              { label: 'Hire Me',         value: hireCount },
              { label: 'Stay in Touch',   value: touchCount },
            ].map(({ label, value }) => (
              <div key={label} className="dash-stat-card">
                <div className="dash-stat-val">{value}</div>
                <div className="dash-stat-label">{label}</div>
              </div>
            ))}
          </div>

          {/* Breakdown rows */}
          <div className="dash-grid-2">

            <div className="dash-panel">
              <div className="dash-panel-title">Top Countries</div>
              {topCountries.length === 0
                ? <p className="dash-empty">No data yet</p>
                : topCountries.map(([country, count]) => (
                  <div key={country} className="dash-bar-row">
                    <span className="dash-bar-label">{country}</span>
                    <div className="dash-bar-track">
                      <div
                        className="dash-bar-fill"
                        style={{ width: `${(count / totalVisits) * 100}%` }}
                      />
                    </div>
                    <span className="dash-bar-count">{count}</span>
                  </div>
                ))
              }
            </div>

            <div className="dash-panel">
              <div className="dash-panel-title">Devices</div>
              {topDevices.length === 0
                ? <p className="dash-empty">No data yet</p>
                : topDevices.map(([device, count]) => (
                  <div key={device} className="dash-bar-row">
                    <span className="dash-bar-label">{device.split('/')[0].trim()}</span>
                    <div className="dash-bar-track">
                      <div
                        className="dash-bar-fill"
                        style={{ width: `${(count / totalVisits) * 100}%` }}
                      />
                    </div>
                    <span className="dash-bar-count">{count}</span>
                  </div>
                ))
              }
            </div>

            <div className="dash-panel">
              <div className="dash-panel-title">Browsers</div>
              {topBrowsers.length === 0
                ? <p className="dash-empty">No data yet</p>
                : topBrowsers.map(([browser, count]) => (
                  <div key={browser} className="dash-bar-row">
                    <span className="dash-bar-label">{browser}</span>
                    <div className="dash-bar-track">
                      <div
                        className="dash-bar-fill"
                        style={{ width: `${(count / totalVisits) * 100}%` }}
                      />
                    </div>
                    <span className="dash-bar-count">{count}</span>
                  </div>
                ))
              }
            </div>

            <div className="dash-panel">
              <div className="dash-panel-title">Contact Breakdown</div>
              {totalContacts === 0
                ? <p className="dash-empty">No contacts yet</p>
                : [
                    ['Hire Me',       hireCount,  totalContacts],
                    ['Stay in Touch', touchCount, totalContacts],
                  ].map(([label, count, total]) => (
                    <div key={label} className="dash-bar-row">
                      <span className="dash-bar-label">{label}</span>
                      <div className="dash-bar-track">
                        <div
                          className="dash-bar-fill"
                          style={{ width: `${(count / total) * 100}%` }}
                        />
                      </div>
                      <span className="dash-bar-count">{count}</span>
                    </div>
                  ))
              }
            </div>
          </div>

        </div>
      )}

      {/* ── VISITS TABLE ────────────────────────────────────── */}
      {tab === 'visits' && (
        <div className="dash-content">
          <div className="dash-panel">
            <div className="dash-panel-title">All Visits ({visits.length})</div>
            {visits.length === 0
              ? <p className="dash-empty">No visits recorded yet</p>
              : (
                <div className="dash-table-wrap">
                  <table className="dash-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Time</th>
                        <th>IP</th>
                        <th>Location</th>
                        <th>Device</th>
                        <th>Browser</th>
                        <th>Referrer</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...visits].reverse().map((v, i) => (
                        <tr key={i}>
                          <td className="dash-td-muted">{visits.length - i}</td>
                          <td>{v.ts ? new Date(v.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : '—'}</td>
                          <td className="dash-td-mono">{v.ip}</td>
                          <td>{v.city}, {v.country}</td>
                          <td>{v.device}</td>
                          <td>{v.browser}</td>
                          <td className="dash-td-muted">{v.referrer || 'direct'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            }
          </div>
        </div>
      )}

      {/* ── CONTACTS TABLE ──────────────────────────────────── */}
      {tab === 'contacts' && (
        <div className="dash-content">
          <div className="dash-panel">
            <div className="dash-panel-title">All Contacts ({contacts.length})</div>
            {contacts.length === 0
              ? <p className="dash-empty">No contacts yet — popup will collect them</p>
              : (
                <div className="dash-table-wrap">
                  <table className="dash-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Time</th>
                        <th>Type</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Message</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...contacts].reverse().map((c, i) => (
                        <tr key={i}>
                          <td className="dash-td-muted">{contacts.length - i}</td>
                          <td>{c.ts ? new Date(c.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : '—'}</td>
                          <td>
                            <span className={`dash-badge ${c.type === 'hire' ? 'dash-badge-hire' : 'dash-badge-touch'}`}>
                              {c.type === 'hire' ? '🚀 Hire' : '✉ Touch'}
                            </span>
                          </td>
                          <td><strong>{c.name}</strong></td>
                          <td className="dash-td-mono">
                            <a href={`mailto:${c.email}`} className="dash-email-link">{c.email}</a>
                          </td>
                          <td className="dash-td-muted">{c.message || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            }
          </div>
        </div>
      )}

    </div>
  )
}
