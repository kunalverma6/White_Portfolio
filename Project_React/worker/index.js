/**
 * Cloudflare Worker — Kunal Verma Portfolio API
 * Handles: POST /api/visit | POST /api/contact | GET /api/dashboard
 */

// Allowed origins — add any new domains here
const ALLOWED_ORIGINS = [
  '*',
  'https://kunalverma.online',
  'https://www.kunalverma.online',
  'http://localhost:3000',
  'http://localhost:4173',
]

function getCors(request) {
  const origin = request.headers.get('Origin') || ''
  // Allow exact matches + any *.pages.dev preview URLs
  const allowed =
    ALLOWED_ORIGINS.includes(origin) ||
    origin.endsWith('.pages.dev') ||
    origin.endsWith('.workers.dev')
  return {
    'Access-Control-Allow-Origin':  allowed ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-dash-key',
    'Access-Control-Max-Age':       '86400',
  }
}

export default {
  async fetch(request, env) {
    const cors = getCors(request)

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors })
    }

    const url      = new URL(request.url)
    const pathname = url.pathname

    try {
      // ── POST /api/visit ──────────────────────────────────────
      if (pathname === '/api/visit' && request.method === 'POST') {
        const body = await request.json()
        await env.DB.prepare(
          `INSERT INTO visits (ip, city, region, country, device, browser, referrer, page, ts)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          body.ip      || 'unknown',
          body.city    || 'unknown',
          body.region  || 'unknown',
          body.country || 'unknown',
          body.device  || 'unknown',
          body.browser || 'unknown',
          body.referrer|| 'direct',
          body.page    || 'unknown',
          body.ts      || new Date().toISOString(),
        ).run()

        return json({ ok: true }, 201, cors)
      }

      // ── POST /api/contact ────────────────────────────────────
      if (pathname === '/api/contact' && request.method === 'POST') {
        const body = await request.json()
        if (!body.name || !body.email) {
          return json({ error: 'name and email required' }, 400, cors)
        }
        await env.DB.prepare(
          `INSERT INTO contacts (name, email, message, type, ts)
           VALUES (?, ?, ?, ?, ?)`
        ).bind(
          body.name.trim(),
          body.email.trim().toLowerCase(),
          body.message || '',
          body.type    || 'touch',
          new Date().toISOString(),
        ).run()

        return json({ ok: true }, 201, cors)
      }

      // ── GET /api/dashboard ───────────────────────────────────
      if (pathname === '/api/dashboard' && request.method === 'GET') {
        const key = request.headers.get('x-dash-key')
        if (!key || key !== env.DASH_KEY) {
          return json({ error: 'Unauthorized' }, 401, cors)
        }

        const [visitsRes, contactsRes] = await Promise.all([
          env.DB.prepare('SELECT * FROM visits   ORDER BY id DESC LIMIT 500').all(),
          env.DB.prepare('SELECT * FROM contacts ORDER BY id DESC LIMIT 200').all(),
        ])

        return json({
          visits:   visitsRes.results   || [],
          contacts: contactsRes.results || [],
        }, 200, cors)
      }

      return json({ error: 'Not found' }, 404, cors)

    } catch (err) {
      return json({ error: err.message }, 500, cors)
    }
  },
}

function json(data, status = 200, cors = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  })
}

// /**
//  * Cloudflare Worker — Kunal Verma Portfolio API
//  * Handles: POST /api/visit | POST /api/contact | GET /api/dashboard
//  *
//  * Setup:
//  *   1. wrangler d1 create portfolio-db
//  *   2. Paste the DB ID into wrangler.toml
//  *   3. wrangler d1 execute portfolio-db --file=./schema.sql
//  *   4. wrangler deploy
//  */

// const CORS = {
//   // 'Access-Control-Allow-Origin':  '*',
//   'Access-Control-Allow-Origin':  'https://kunalverma.online',
//   'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
//   'Access-Control-Allow-Headers': 'Content-Type, x-dash-key',
// }

// export default {
//   async fetch(request, env) {
//     // Handle CORS preflight
//     if (request.method === 'OPTIONS') {
//       return new Response(null, { status: 204, headers: CORS })
//     }

//     const url      = new URL(request.url)
//     const pathname = url.pathname

//     try {
//       // ── POST /api/visit ──────────────────────────────────────
//       if (pathname === '/api/visit' && request.method === 'POST') {
//         const body = await request.json()
//         await env.DB.prepare(
//           `INSERT INTO visits (ip, city, region, country, device, browser, referrer, page, ts)
//            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
//         ).bind(
//           body.ip      || 'unknown',
//           body.city    || 'unknown',
//           body.region  || 'unknown',
//           body.country || 'unknown',
//           body.device  || 'unknown',
//           body.browser || 'unknown',
//           body.referrer|| 'direct',
//           body.page    || 'unknown',
//           body.ts      || new Date().toISOString(),
//         ).run()

//         return json({ ok: true }, 201)
//       }

//       // ── POST /api/contact ────────────────────────────────────
//       if (pathname === '/api/contact' && request.method === 'POST') {
//         const body = await request.json()
//         if (!body.name || !body.email) {
//           return json({ error: 'name and email required' }, 400)
//         }
//         await env.DB.prepare(
//           `INSERT INTO contacts (name, email, message, type, ts)
//            VALUES (?, ?, ?, ?, ?)`
//         ).bind(
//           body.name.trim(),
//           body.email.trim().toLowerCase(),
//           body.message || '',
//           body.type    || 'touch',
//           new Date().toISOString(),
//         ).run()

//         return json({ ok: true }, 201)
//       }

//       // ── GET /api/dashboard ───────────────────────────────────
//       if (pathname === '/api/dashboard' && request.method === 'GET') {
//         // Simple key-based auth
//         const key = request.headers.get('x-dash-key')
//         if (key !== env.DASH_KEY) {
//           return json({ error: 'Unauthorized' }, 401)
//         }

//         const [visitsRes, contactsRes] = await Promise.all([
//           env.DB.prepare('SELECT * FROM visits   ORDER BY id DESC LIMIT 500').all(),
//           env.DB.prepare('SELECT * FROM contacts ORDER BY id DESC LIMIT 200').all(),
//         ])

//         return json({
//           visits:   visitsRes.results   || [],
//           contacts: contactsRes.results || [],
//         })
//       }

//       return json({ error: 'Not found' }, 404)

//     } catch (err) {
//       return json({ error: err.message }, 500)
//     }
//   },
// }

// function json(data, status = 200) {
//   return new Response(JSON.stringify(data), {
//     status,
//     headers: { ...CORS, 'Content-Type': 'application/json' },
//   })
// }
