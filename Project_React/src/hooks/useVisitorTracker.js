import { useEffect } from 'react'

const WORKER_URL = import.meta.env.VITE_WORKER_URL || 'https://your-worker.workers.dev'

export default function useVisitorTracker() {
  useEffect(() => {
    if (sessionStorage.getItem('visit_tracked')) return

    const track = async () => {
      try {
        const geo  = await fetch('https://ipapi.co/json/').then(r => r.json())
        await fetch(`${WORKER_URL}/api/visit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ip:       geo.ip          || 'unknown',
            city:     geo.city        || 'unknown',
            country:  geo.country_name|| 'unknown',
            region:   geo.region      || 'unknown',
            device:   getDevice(),
            browser:  getBrowser(),
            referrer: document.referrer || 'direct',
            page:     window.location.hostname,
            ts:       new Date().toISOString(),
          }),
        })
        sessionStorage.setItem('visit_tracked', '1')
      } catch {
        // always fail silently
      }
    }

    const t = setTimeout(track, 2500)
    return () => clearTimeout(t)
  }, [])
}

function getDevice() {
  const ua = navigator.userAgent
  const type = /Mobile|Android|iPhone/i.test(ua) ? 'Mobile'
             : /iPad|Tablet/i.test(ua)            ? 'Tablet'
             : 'Desktop'
  const os   = /Win/.test(navigator.platform)  ? 'Windows'
             : /Mac/.test(navigator.platform)  ? 'MacOS'
             : /Linux/.test(navigator.platform) ? 'Linux'
             : /Android/.test(ua)               ? 'Android'
             : /iPhone|iPad/.test(ua)           ? 'iOS'
             : 'Unknown'
  return `${type} / ${os}`
}

function getBrowser() {
  const ua = navigator.userAgent
  if (/Edg/.test(ua))       return 'Edge'
  if (/OPR|Opera/.test(ua)) return 'Opera'
  if (/Chrome/.test(ua))    return 'Chrome'
  if (/Firefox/.test(ua))   return 'Firefox'
  if (/Safari/.test(ua))    return 'Safari'
  return 'Unknown'
}
