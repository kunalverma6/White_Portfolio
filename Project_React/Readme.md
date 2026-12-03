# Kunal Verma — Portfolio

> Personal portfolio website with visitor analytics dashboard, contact tracking,  
> and Cloudflare-powered backend. Live at **kunalverma.online**

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Project Structure](#3-project-structure)
4. [Prerequisites](#4-prerequisites)
5. [Local Setup](#5-local-setup)
6. [Environment Variables](#6-environment-variables)
7. [Cloudflare Worker & D1 Setup](#7-cloudflare-worker--d1-setup)
8. [Deploy to Production](#8-deploy-to-production)
9. [Dashboard Access](#9-dashboard-access)
10. [Database Reference](#10-database-reference)
11. [Useful Commands](#11-useful-commands)
12. [Customisation Guide](#12-customisation-guide)
13. [Troubleshooting](#13-troubleshooting)

---

## 1. Project Overview

A minimalist black-and-white portfolio built in React + Vite with:

- **Portfolio site** — Hero, About, Stack, Experience, Projects, Education, Contact sections
- **Visitor tracking** — Anonymous analytics saved to Cloudflare D1 (IP, city, country, device, browser, referrer)
- **Contact popup** — Voluntary "Let's Connect" form that saves name + email to D1
- **Private dashboard** — Password-protected `/dashboard` page showing all analytics and contacts
- **Cloudflare Worker** — Serverless API handling all data in/out
- **Custom cursor** — Smooth RAF-based cursor with ring trail
- **Scroll animations** — IntersectionObserver fade-up on every section
- **Typewriter hero** — Cycles through roles with typing animation

---

## 2. Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 18.3.1 | UI framework |
| Vite | 5.4.2 | Build tool & dev server |
| JavaScript (ESM) | ES2022 | Language |
| CSS Variables | — | Theming & design tokens |
| Bebas Neue | Google Fonts | Display / heading font |
| Cormorant Garamond | Google Fonts | Serif / italic font |
| DM Mono | Google Fonts | Body / monospace font |

### Backend & Infrastructure
| Technology | Version | Purpose |
|---|---|---|
| Cloudflare Workers | Runtime | Serverless API (free tier) |
| Cloudflare D1 | SQLite | Database (free tier) |
| Cloudflare Pages | — | Frontend hosting (free tier) |
| Wrangler CLI | 3.78+ | Cloudflare deployment tool |

### External APIs (free, no key needed)
| API | Purpose |
|---|---|
| ipapi.co | Visitor geolocation — IP, city, country, region |

### Dev Tools
| Tool | Purpose |
|---|---|
| Node.js 24 | Runtime |
| npm | Package manager |
| VS Code | Recommended editor |

---

## 3. Project Structure

```
kunal-v2/
│
├── index.html                        # Vite HTML entry point
├── vite.config.js                    # Vite + React plugin config
├── wrangler.toml                     # Cloudflare Worker config + D1 binding
├── package.json                      # Dependencies and npm scripts
├── .env                              # Local secrets (NOT committed to git)
├── .env.example                      # Template for .env
├── .gitignore                        # Ignores node_modules, dist, .env
├── README.md                         # This file
├── DEPLOY.md                         # Quick deploy reference
│
├── public/                           # Static assets served as-is
│   └── KunalVerma_2.2.docx          # Resume (downloadable)
│
├── worker/                           # Cloudflare Worker (serverless API)
│   ├── index.js                      # API routes: /api/visit, /api/contact, /api/dashboard
│   └── schema.sql                    # D1 database schema (visits + contacts tables)
│
└── src/
    ├── main.jsx                      # React DOM root
    ├── App.jsx                       # Root component + client-side routing
    ├── index.css                     # All global styles + CSS variables
    │
    ├── data/
    │   └── portfolio.jsx             # ✏️  ALL your content lives here
    │                                 #    (roles, stack, experience, projects, contacts)
    │
    ├── hooks/
    │   ├── useCursor.js              # Custom cursor — RAF loop, expand/reset
    │   ├── useReveal.js              # IntersectionObserver scroll fade-in
    │   ├── useCountUp.js             # Animated number counter (stats section)
    │   └── useVisitorTracker.js      # Silent visitor tracking → Worker API
    │
    ├── components/
    │   ├── Navbar.jsx                # Fixed nav + active section highlight
    │   ├── Hero.jsx                  # Full-viewport hero with cert pill + CTA
    │   ├── Marquee.jsx               # Infinite scrolling skill ticker
    │   ├── About.jsx                 # Bio + animated stats + AWS cert box
    │   ├── Skills.jsx                # 6-category skill grid
    │   ├── Experience.jsx            # 3 jobs with bullet points + tags
    │   ├── Projects.jsx              # 5 projects, first one featured/wide
    │   ├── Education.jsx             # MCA + BCA education cards
    │   ├── Contact.jsx               # Big type CTA + social links
    │   ├── ContactPopup.jsx          # Timed popup — collects name + email
    │   ├── SectionHeader.jsx         # Reusable numbered section header
    │   ├── FadeUp.jsx                # Reusable scroll reveal wrapper
    │   └── StatBox.jsx               # Count-up animated stat box
    │
    └── pages/
        └── Dashboard.jsx             # Private analytics dashboard (/dashboard)
```

---

## 4. Prerequisites

Install these before starting:

### Node.js 24
Download from https://nodejs.org  
Verify:
```bash
node --version
# Should show v24.x.x

npm --version
# Should show 10.x.x or higher
```

### Wrangler CLI (Cloudflare)
```bash
npm install --save-dev wrangler@4
```
Verify:
```bash
npx wrangler --version
# Should show wrangler 4.x.x
```

### Cloudflare Account
- Sign up free at https://cloudflare.com
- No credit card required for Workers + D1 + Pages free tier

### Login to Cloudflare via Wrangler
```bash
npx wrangler login
```
This opens your browser — log in and authorise. Your token is saved locally.

Verify login:
```bash
npx wrangler whoami
# Should show your Cloudflare account email
```

---

## 5. Local Setup

### Step 1 — Clone / extract the project
```bash
cd C:\Users\kaunal.deloitte\Downloads
# Extract the zip, then:
cd kunal-v2
```

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Create your .env file
```bash
# Copy the example file
copy .env.example .env
```
Then edit `.env` with your real values (see Section 6).

### Step 4 — Start the dev server
```bash
npm run dev
```
Opens at: http://localhost:3000

### Step 5 — Verify pages work
| URL | Expected |
|---|---|
| http://localhost:3000 | Portfolio homepage |
| http://localhost:3000/dashboard | Login screen → analytics dashboard |

---

## 6. Environment Variables

Create a file named `.env` in the project root:

```env
# ── Cloudflare Worker URL ──────────────────────────────────────
# Get this after running: npx wrangler deploy
# Format: https://kunal-portfolio-api.YOUR_SUBDOMAIN.workers.dev
VITE_WORKER_URL=https://kunal-portfolio-api.YOUR_SUBDOMAIN.workers.dev

# ── Dashboard Password ─────────────────────────────────────────
# Must EXACTLY match the DASH_KEY secret you set in Cloudflare
# Set the Worker secret with: npx wrangler secret put DASH_KEY
VITE_DASHBOARD_PASSWORD=Kunal@2000
```

> ⚠️  Never commit `.env` to Git. It is already in `.gitignore`.

### Verify .env is loaded correctly
```bash
npm run dev
# In browser console on localhost:3000, run:
# console.log(import.meta.env.VITE_WORKER_URL)
# Should show your Worker URL, not undefined
```

---

## 7. Cloudflare Worker & D1 Setup

### Step 1 — Check your D1 database exists
Your database `portfolio-db` with ID `e92cf5d7-0670-4419-a81f-9cd5874eafee` is already created.

Verify it exists on Cloudflare (remote):
```bash
npx wrangler d1 list
# Should show portfolio-db in the list
```

### Step 2 — Push schema to REMOTE database
The tables exist locally already. Push them to Cloudflare's remote D1:
```bash
npx wrangler d1 execute portfolio-db --remote --file=./worker/schema.sql
```

Verify tables exist on remote:
```bash
npx wrangler d1 execute portfolio-db --remote --command="SELECT name FROM sqlite_master WHERE type='table'"
# Expected output:
# visits
# contacts
# sqlite_sequence
```

### Step 3 — Deploy the Worker
```bash
npx wrangler deploy
```

Expected output:
```
✅ Deployed kunal-portfolio-api
   https://kunal-portfolio-api.YOUR_SUBDOMAIN.workers.dev
```

Copy that URL and paste it into your `.env` as `VITE_WORKER_URL`.

### Step 4 — Set the dashboard secret password
This is the password that protects your `/dashboard` page.  
It must match `VITE_DASHBOARD_PASSWORD` in your `.env`:

```bash
npx wrangler secret put DASH_KEY
# Prompt appears: Enter a secret value:
# Type:  Kunal@2000
# Press Enter
```

Verify the secret was saved:
```bash
npx wrangler secret list
# Should show: DASH_KEY
```

### Step 5 — Test the Worker is live
```bash
# Test visit tracking endpoint
curl https://kunal-portfolio-api.YOUR_SUBDOMAIN.workers.dev/api/visit ^
  -X POST ^
  -H "Content-Type: application/json" ^
  -d "{\"ip\":\"1.2.3.4\",\"city\":\"Delhi\",\"country\":\"India\",\"device\":\"Desktop / Windows\",\"browser\":\"Chrome\",\"referrer\":\"direct\",\"page\":\"kunalverma.online\"}"

# Expected response: {"ok":true}
```

```bash
# Test dashboard endpoint (replace Kunal@2000 with your password)
curl https://kunal-portfolio-api.YOUR_SUBDOMAIN.workers.dev/api/dashboard ^
  -H "x-dash-key: Kunal@2000"

# Expected response: {"visits":[...],"contacts":[...]}
```

### Step 6 — Fix CORS for kunalverma.online
Open `worker/index.js` and update the CORS block at the top:

```js
const CORS = {
  'Access-Control-Allow-Origin':  'https://kunalverma.online',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, x-dash-key',
}
```

Then redeploy:
```bash
npx wrangler deploy
```

---

## 8. Deploy to Production

### Step 1 — Build the frontend
```bash
npm run build
```
This creates a `dist/` folder with all compiled files.

Verify build succeeded:
```bash
# dist/ folder should contain index.html + assets/
dir dist
```

### Step 2 — Deploy to Cloudflare Pages

**Option A — Wrangler CLI (recommended):**
```bash
npx wrangler pages deploy dist --project-name=kunal-portfolio
```

First time it will ask you to create the project — press Enter to confirm.

**Option B — Cloudflare Dashboard:**
1. Go to https://dash.cloudflare.com
2. Click **Workers & Pages** → **Create**
3. Choose **Pages** → **Upload assets**
4. Upload the `dist/` folder
5. Set project name: `kunal-portfolio`

### Step 3 — Add environment variables in Cloudflare Pages
Go to: **Pages → kunal-portfolio → Settings → Environment Variables → Production**

Add these two variables:
| Variable | Value |
|---|---|
| `VITE_WORKER_URL` | `https://kunal-portfolio-api.YOUR_SUBDOMAIN.workers.dev` |
| `VITE_DASHBOARD_PASSWORD` | `Kunal@2000` |

Click **Save** then **Redeploy**.

### Step 4 — Connect your custom domain (kunalverma.online)
1. Go to **Pages → kunal-portfolio → Custom Domains**
2. Click **Set up a custom domain**
3. Enter: `kunalverma.online`
4. Cloudflare will auto-configure DNS since your domain is already on Cloudflare

Verify:
```bash
# Wait 2-3 minutes then check
curl -I https://kunalverma.online
# Should return HTTP/2 200
```

### Step 5 — Full end-to-end verification
```bash
# 1. Check site loads
curl -s -o /dev/null -w "%{http_code}" https://kunalverma.online
# Expected: 200

# 2. Check Worker is reachable from production domain
curl https://kunal-portfolio-api.YOUR_SUBDOMAIN.workers.dev/api/visit ^
  -X POST ^
  -H "Content-Type: application/json" ^
  -d "{\"ip\":\"test\",\"city\":\"Test\",\"country\":\"Test\",\"device\":\"Desktop\",\"browser\":\"Chrome\",\"referrer\":\"direct\",\"page\":\"kunalverma.online\"}"
# Expected: {"ok":true}

# 3. Check dashboard
# Visit: https://kunalverma.online/dashboard
# Enter password: Kunal@2000
# You should see the visit you just inserted above
```

---

## 9. Dashboard Access

**URL:** `https://kunalverma.online/dashboard`  
**Password:** Your `VITE_DASHBOARD_PASSWORD` value

### What you can see

**Overview Tab**
- Total visits count
- Unique visitors (by IP)
- Today's visits
- Total contacts
- Hire Me requests count
- Stay in Touch count
- Bar charts: Top countries, Devices, Browsers, Contact breakdown

**Visits Tab**
Full table of every visit with:
- Timestamp (IST timezone)
- IP address
- City + Country
- Device type + OS
- Browser
- Referrer (where they came from)

**Contacts Tab**
Everyone who filled the popup form:
- Timestamp
- Type (Hire Me / Stay in Touch)
- Name
- Email (clickable mailto link)
- Message

### How visits are tracked
1. Visitor opens `kunalverma.online`
2. After **2.5 seconds**, `useVisitorTracker` hook fires silently
3. Calls `ipapi.co/json/` to get geolocation (free, no key needed)
4. POSTs data to `https://kunal-portfolio-api.YOUR_SUBDOMAIN.workers.dev/api/visit`
5. Worker saves to `visits` table in D1
6. `sessionStorage` flag prevents duplicate tracking on same tab refresh

### How contacts are collected
1. After **8 seconds**, `ContactPopup` appears with a subtle animation
2. User voluntarily fills Name + Email + message (optional)
3. On submit, POSTs to `/api/contact`
4. Worker saves to `contacts` table in D1
5. Appears in dashboard Contacts tab

---

## 10. Database Reference

### visits table
```sql
CREATE TABLE visits (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  ip       TEXT,        -- visitor IP address
  city     TEXT,        -- city name
  region   TEXT,        -- state/region
  country  TEXT,        -- country name
  device   TEXT,        -- e.g. "Desktop / Windows"
  browser  TEXT,        -- e.g. "Chrome"
  referrer TEXT,        -- referring URL or "direct"
  page     TEXT,        -- hostname e.g. "kunalverma.online"
  ts       TEXT         -- ISO 8601 timestamp
);
```

### contacts table
```sql
CREATE TABLE contacts (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  name    TEXT NOT NULL,
  email   TEXT NOT NULL,
  message TEXT,
  type    TEXT DEFAULT 'touch',  -- "hire" or "touch"
  ts      TEXT                   -- ISO 8601 timestamp
);
```

### Useful raw SQL queries
```bash
# All visits today
npx wrangler d1 execute portfolio-db --remote --command="SELECT * FROM visits WHERE ts LIKE '2026-03-%' ORDER BY id DESC"

# Visits by country
npx wrangler d1 execute portfolio-db --remote --command="SELECT country, COUNT(*) as total FROM visits GROUP BY country ORDER BY total DESC"

# Visits by device
npx wrangler d1 execute portfolio-db --remote --command="SELECT device, COUNT(*) as total FROM visits GROUP BY device ORDER BY total DESC"

# All hire requests
npx wrangler d1 execute portfolio-db --remote --command="SELECT * FROM contacts WHERE type='hire' ORDER BY id DESC"

# All contacts with email
npx wrangler d1 execute portfolio-db --remote --command="SELECT name, email, message, ts FROM contacts ORDER BY id DESC"

# Total unique IPs
npx wrangler d1 execute portfolio-db --remote --command="SELECT COUNT(DISTINCT ip) as unique_visitors FROM visits"
```

---

## 11. Useful Commands

### Development
```bash
npm run dev                    # Start local dev server at localhost:3000
npm run build                  # Build for production → dist/
npm run preview                # Preview the production build locally
```

### Worker
```bash
npm run worker:dev             # Run Worker locally (wrangler dev)
npm run worker:deploy          # Deploy Worker to Cloudflare
npx wrangler deploy            # Same as above
npx wrangler tail              # Live logs from deployed Worker
npx wrangler secret put DASH_KEY   # Set/update dashboard password
npx wrangler secret list       # List all secrets
```

### Database (D1)
```bash
# Local (your machine)
npx wrangler d1 execute portfolio-db --command="SELECT * FROM visits LIMIT 10"
npx wrangler d1 execute portfolio-db --command="SELECT * FROM contacts"

# Remote (Cloudflare, real data)
npx wrangler d1 execute portfolio-db --remote --command="SELECT * FROM visits ORDER BY id DESC LIMIT 10"
npx wrangler d1 execute portfolio-db --remote --command="SELECT * FROM contacts ORDER BY id DESC"
npx wrangler d1 execute portfolio-db --remote --command="SELECT COUNT(*) as total FROM visits"
npx wrangler d1 execute portfolio-db --remote --file=./worker/schema.sql

# Delete test data
npx wrangler d1 execute portfolio-db --remote --command="DELETE FROM visits WHERE ip='test'"
```

### Pages (Frontend)
```bash
npx wrangler pages deploy dist --project-name=kunal-portfolio   # Deploy frontend
npx wrangler pages list                                          # List all Pages projects
```

### Verify everything is working
```bash
# 1. Check Node version
node --version          # Should be v24.x.x

# 2. Check Wrangler version
npx wrangler --version  # Should be 4.x.x

# 3. Check logged in to Cloudflare
npx wrangler whoami     # Should show your email

# 4. Check D1 database exists
npx wrangler d1 list    # Should show portfolio-db

# 5. Check Worker is deployed
npx wrangler deployments list --name kunal-portfolio-api

# 6. Check site is live
curl -I https://kunalverma.online
```

---

## 12. Customisation Guide

### Change personal details
All your content is in one file:
```
src/data/portfolio.jsx
```
Edit: roles, stack categories, experience, projects, contact links.

### Change colour theme
Only one block to edit in `src/index.css`:
```css
:root {
  --white:  #f7f7f4;   /* main background */
  --off:    #eeede8;   /* cards, marquee background */
  --black:  #0d0d0d;   /* headings, buttons */
  --ink:    #1a1a1a;   /* body text */
  --gray-5: #555555;   /* muted text */
}
```

### Add a hero background pattern
In `src/index.css`, find `.hero` and add:
```css
/* Dot grid (recommended) */
.hero {
  background-image: radial-gradient(circle, rgba(0,0,0,.18) 1px, transparent 1px);
  background-size: 24px 24px;
}

/* Fine grid lines */
.hero {
  background-image:
    linear-gradient(rgba(0,0,0,.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,0,0,.06) 1px, transparent 1px);
  background-size: 40px 40px;
}
```

### Add your photo (split layout)
1. Place your photo at `public/kunal-photo.jpg`
2. In `src/components/Hero.jsx`, add after the hero content:
```jsx
<div className="hero-right">
  <img src="/kunal-photo.jpg" alt="Kunal Verma" className="hero-photo" />
</div>
```
3. In `src/index.css`:
```css
.hero         { flex-direction: row !important; padding: 0 !important; }
.hero-right   { width: 42%; height: 100vh; overflow: hidden; }
.hero-photo   { width: 100%; height: 100%; object-fit: cover; filter: grayscale(20%); }
```

### Update resume
Replace the file at:
```
public/KunalVerma_2.2.docx
```
The download link in Hero.jsx points to `/KunalVerma_2.2.docx`.

### Update social links
In `src/data/portfolio.jsx`, update `CONTACT_LINKS`:
```js
export const CONTACT_LINKS = [
  { label: '+91 79828 92132', href: 'tel:+917982892132' },
  { label: 'LinkedIn',        href: 'https://linkedin.com/in/YOUR_HANDLE' },
  { label: 'GitHub',          href: 'https://github.com/YOUR_HANDLE' },
  { label: 'Azure DevOps',    href: 'https://dev.azure.com/YOUR_ORG' },
  { label: 'Download CV',     href: '/KunalVerma_2.2.docx' },
]
```

### Change dashboard password
```bash
# 1. Update Worker secret
npx wrangler secret put DASH_KEY
# Enter new password when prompted

# 2. Update your .env
VITE_DASHBOARD_PASSWORD=YourNewPassword

# 3. Update Pages environment variable in Cloudflare dashboard
# Pages → kunal-portfolio → Settings → Environment Variables

# 4. Rebuild and redeploy
npm run build
npx wrangler pages deploy dist --project-name=kunal-portfolio
```

---

## 13. Troubleshooting

### "Failed to load data" on dashboard
**Cause:** Worker URL is wrong or DASH_KEY doesn't match password.  
**Fix:**
```bash
# 1. Get your actual Worker URL
npx wrangler deployments list --name kunal-portfolio-api

# 2. Test it manually
curl https://YOUR_WORKER_URL/api/dashboard -H "x-dash-key: Kunal@2000"
# Should return JSON, not 401

# 3. Update .env with correct URL
# 4. Rebuild: npm run build
# 5. Redeploy: npx wrangler pages deploy dist --project-name=kunal-portfolio
```

### "Failed to fetch" / CORS error in browser console
**Cause:** Worker CORS is set to wrong domain.  
**Fix:** In `worker/index.js`, update:
```js
'Access-Control-Allow-Origin': 'https://kunalverma.online',
```
Then redeploy: `npx wrangler deploy`

### Visits not being tracked
**Cause:** ipapi.co rate limit (1000 req/day on free tier) or Worker is down.  
**Check:**
```bash
# Test ipapi.co directly
curl https://ipapi.co/json/

# Check Worker logs live
npx wrangler tail
# Then visit your site and watch for errors
```

### Dashboard shows 0 visits but DB has data
**Cause:** Worker is querying local D1, not remote.  
**Fix:** Make sure `wrangler.toml` has the correct `database_id`:
```toml
database_id = "e92cf5d7-0670-4419-a81f-9cd5874eafee"
```
Then redeploy: `npx wrangler deploy`

### Build fails
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm run build
```

### Wrangler warning about outdated version
```bash
npm install --save-dev wrangler@4
npx wrangler --version   # Verify: 4.x.x
```

### Port 3000 already in use
```bash
# Kill the process using port 3000
npx kill-port 3000
npm run dev
```

---

## API Reference

| Method | Endpoint | Auth | Body | Response |
|---|---|---|---|---|
| POST | `/api/visit` | None | `{ip, city, region, country, device, browser, referrer, page, ts}` | `{ok: true}` |
| POST | `/api/contact` | None | `{name, email, message, type}` | `{ok: true}` |
| GET | `/api/dashboard` | `x-dash-key` header | — | `{visits: [...], contacts: [...]}` |

---

## Free Tier Limits

| Service | Free Limit | Your Usage |
|---|---|---|
| Cloudflare Workers | 100,000 req/day | ~50-500/day for portfolio |
| Cloudflare D1 | 5 million rows read/day | Negligible |
| Cloudflare Pages | Unlimited sites | 1 site |
| ipapi.co | 1,000 req/day | 1 per unique visitor |

All well within free limits for a personal portfolio. No credit card needed.

---

## Author

**Kunal Verma**  
Full Stack Engineer · AWS Certified Solutions Architect (SAA-C03)  
Delhi, India

- Email: KunalVerma465@gmail.com
- Phone: +91 79828 92132
- Website: https://kunalverma.online
- LinkedIn: https://linkedin.com/in/kunal
- GitHub: https://github.com/kunal

---

*Built with React 18 + Vite 5 + Cloudflare Workers + D1*