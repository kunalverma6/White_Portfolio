# Kunal Verma Portfolio — Deployment Guide
# Node 24 + Cloudflare D1 + Workers + Pages

================================================================
STEP 1 — UPDATE WRANGLER (you're on v3, update to v4)
================================================================

npm install --save-dev wrangler@4

================================================================
STEP 2 — DEPLOY THE WORKER (your API)
================================================================

Run from the kunal-v2 folder:

  npx wrangler deploy

After deploy you'll see output like:
  ✅ Deployed to: https://kunal-portfolio-api.YOUR_NAME.workers.dev

Copy that URL — you need it in Step 4.

================================================================
STEP 3 — RUN SCHEMA ON REMOTE DB (tables already exist locally,
          push them to remote Cloudflare D1)
================================================================

  npx wrangler d1 execute portfolio-db --remote --file=./worker/schema.sql

Verify:
  npx wrangler d1 execute portfolio-db --remote --command="SELECT name FROM sqlite_master WHERE type='table'"

================================================================
STEP 4 — SET THE DASHBOARD SECRET PASSWORD IN THE WORKER
================================================================

  npx wrangler secret put DASH_KEY

When prompted, type your chosen password (e.g. kunal@admin2026) and press Enter.
This password protects your /dashboard page.

================================================================
STEP 5 — CREATE YOUR .env FILE (copy from .env.example)
================================================================

Create a file called .env in the kunal-v2 folder:

  VITE_WORKER_URL=https://kunal-portfolio-api.YOUR_NAME.workers.dev
  VITE_DASHBOARD_PASSWORD=kunal@admin2026

⚠️  Use the EXACT same password you set in Step 4 as DASH_KEY.
⚠️  Replace the worker URL with the one from Step 2.

================================================================
STEP 6 — TEST LOCALLY
================================================================

  npm run dev

Visit http://localhost:3000          → portfolio
Visit http://localhost:3000/dashboard → your analytics dashboard

================================================================
STEP 7 — BUILD & DEPLOY FRONTEND TO CLOUDFLARE PAGES
================================================================

  npm run build

Then deploy the dist/ folder to Cloudflare Pages:

Option A — Cloudflare Dashboard (easiest):
  1. Go to dash.cloudflare.com → Workers & Pages → Create
  2. Upload the dist/ folder directly
  3. Add environment variables:
     VITE_WORKER_URL = https://kunal-portfolio-api.YOUR_NAME.workers.dev
     VITE_DASHBOARD_PASSWORD = kunal@admin2026

Option B — Wrangler CLI:
  npx wrangler pages deploy dist --project-name=kunal-portfolio

================================================================
DASHBOARD ACCESS
================================================================

URL:      https://yoursite.pages.dev/dashboard
Password: whatever you set as DASH_KEY in Step 4

What you'll see:
  - Overview tab: Total visits, unique IPs, today's count, contacts, bar charts
  - Visits tab:   Full table with IP, location, device, browser, time
  - Contacts tab: Everyone who filled the popup form with name + email

================================================================
HOW TRACKING WORKS
================================================================

1. Visitor opens your portfolio
2. After 2.5 seconds, useVisitorTracker fires (silent, no popup)
3. It calls ipapi.co to get their city/country/IP
4. Posts anonymously to your Worker at /api/visit
5. Worker saves to D1 visits table
6. You see it on /dashboard

If someone fills the "Let's Connect" popup:
- Their name + email + message saves to D1 contacts table
- Shows in the Contacts tab on dashboard

================================================================
USEFUL COMMANDS
================================================================

# See live visits in remote DB
npx wrangler d1 execute portfolio-db --remote --command="SELECT * FROM visits ORDER BY id DESC LIMIT 10"

# See all contacts
npx wrangler d1 execute portfolio-db --remote --command="SELECT * FROM contacts ORDER BY id DESC"

# See Worker logs live
npx wrangler tail kunal-portfolio-api

# Update Worker after code change
npx wrangler deploy
