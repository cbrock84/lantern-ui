# KDP Admin Dashboard

Unified admin dashboard for the KDP paperback publishing operations of the Lantern Learn imprints. It was deployed at `admin.lanternlearn.com` and bundled the day-to-day publishing tools into one place:

- **Pipeline console** — KDP catalog/pipeline overview (`KdpDashboard`)
- **Bulk listing generator** — batch-produce KDP listing copy (`BulkListingGenerator`)
- **Pricing optimizer** — per-marketplace price/royalty tuning (`PricingOptimizer`)
- **Upload assistant** — step-by-step KDP upload helper (`UploadAssistant`)
- **Help page** — internal usage docs (`Help`)

## Status: RETIRED (July 2026)

**This project is retired.** The Lantern Learn business moved to digital-only online courses in July 2026, and all KDP paperback operations ended. Nothing here is maintained or expected to run again; the repo is kept for reference only.

Decommissioning notes:

- The deployment at **`admin.lanternlearn.com`** (Cloudflare Worker `kdp-admin`) can be torn down.
- The Worker holds secrets — **`BASIC_AUTH_USER`**, **`BASIC_AUTH_PASS`**, and **`ANTHROPIC_API_KEY`** — which should be **revoked/removed** when the Worker is deleted (rotate/revoke the Anthropic key at the provider, not just in Cloudflare).

## Stack

- **Frontend:** React 19 + Vite single-page app (React Router), served as static assets from the Worker's `ASSETS` binding with SPA fallback.
- **Edge:** Cloudflare Worker (`worker/index.js`, config in `wrangler.jsonc`) that enforces HTTP Basic Auth on every request (`run_worker_first: true`) and proxies `/api/anthropic/messages` to the Anthropic API so the browser never sees the API key.
- **Persistence:** browser `localStorage` only — no server-side database.

## Running locally (for reference)

```bash
npm install
npm run dev      # Vite dev server
npm run build    # build dist/ for the Worker's ASSETS binding
```
