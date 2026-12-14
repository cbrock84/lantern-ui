// Help & Documentation view — rendered at /help.
// Content is fully self-contained; no API calls or state beyond the open-section accordion.

import { useState } from "react";

const COLORS = {
  bg:       "#f8fafc",
  surface:  "#ffffff",
  border:   "#e5e7eb",
  text:     "#111827",
  muted:    "#374151",
  faint:    "#6b7280",
  accent:   "#2563eb",
  accentBg: "#eff6ff",
  warn:     "#92400e",
  warnBg:   "#fffbeb",
  good:     "#065f46",
  goodBg:   "#ecfdf5",
};

function Section({ id, title, defaultOpen, children }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <section id={id} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, marginBottom: 14, overflow: "hidden" }}>
      <button
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        style={{ width: "100%", padding: "14px 18px", border: "none", background: "transparent", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}
      >
        <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.text }}>{title}</span>
        <span style={{ fontSize: 14, color: COLORS.faint }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div style={{ padding: "0 20px 20px", color: COLORS.muted, fontSize: 14, lineHeight: 1.65 }}>
          {children}
        </div>
      )}
    </section>
  );
}

function Callout({ kind = "info", children }) {
  const palette = kind === "warn"
    ? { bg: COLORS.warnBg, fg: COLORS.warn, border: "#fcd34d" }
    : kind === "good"
    ? { bg: COLORS.goodBg, fg: COLORS.good, border: "#a7f3d0" }
    : { bg: COLORS.accentBg, fg: COLORS.accent, border: "#bfdbfe" };
  return (
    <div style={{ background: palette.bg, color: palette.fg, border: `1px solid ${palette.border}`, borderRadius: 8, padding: "10px 14px", margin: "10px 0", fontSize: 13.5 }}>
      {children}
    </div>
  );
}

function Code({ children }) {
  return (
    <code style={{ background: "#f3f4f6", color: "#1f2937", padding: "1px 6px", borderRadius: 4, fontSize: 13, fontFamily: "'SFMono-Regular', Menlo, Consolas, monospace" }}>{children}</code>
  );
}

function Pre({ children }) {
  return (
    <pre style={{ background: "#0f172a", color: "#e2e8f0", padding: "12px 14px", borderRadius: 8, fontSize: 13, overflowX: "auto", lineHeight: 1.5, margin: "10px 0" }}>{children}</pre>
  );
}

function Kbd({ children }) {
  return (
    <kbd style={{ background: "#f3f4f6", border: `1px solid ${COLORS.border}`, borderBottomWidth: 2, borderRadius: 4, padding: "1px 6px", fontSize: 12, fontFamily: "inherit", color: COLORS.muted }}>{children}</kbd>
  );
}

export default function Help({ imprint }) {
  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", padding: "24px 20px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "20px 24px", marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <div>
              <div style={{ fontSize: 12, letterSpacing: 2, color: COLORS.faint, fontWeight: 700, marginBottom: 4 }}>DOCUMENTATION</div>
              <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: COLORS.text, letterSpacing: -0.5 }}>Help & How-To</h1>
            </div>
            {imprint && (
              <span style={{ fontSize: 12, fontWeight: 700, padding: "5px 11px", borderRadius: 12, background: imprint.tint, color: imprint.color, border: `1px solid ${imprint.color}44` }}>
                {imprint.icon}  Viewing as {imprint.label}
              </span>
            )}
          </div>
          <p style={{ fontSize: 14, color: COLORS.muted, marginTop: 10, marginBottom: 0, lineHeight: 1.6 }}>
            Reference for everything this dashboard does. Sections are collapsible — click any heading to expand.
          </p>
        </div>

        {/* Quick nav */}
        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "14px 18px", marginBottom: 18 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.faint, letterSpacing: 1.5, marginBottom: 8 }}>JUMP TO</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {[
              ["overview",    "Overview"],
              ["imprints",    "Imprints"],
              ["dashboard",   "Dashboard"],
              ["listings",    "Bulk Listings"],
              ["pricing",     "Pricing"],
              ["upload",      "Upload Assistant"],
              ["workflows",   "Workflows"],
              ["limitations", "Limitations"],
              ["troubleshoot","Troubleshooting"],
              ["redeploy",    "Redeploy"],
              ["auth",        "Access & Security"],
              ["contact",     "Contact"],
            ].map(([id, label]) => (
              <a key={id} href={`#${id}`} style={{ fontSize: 13, padding: "5px 11px", borderRadius: 20, border: `1px solid ${COLORS.border}`, background: "#f9fafb", color: COLORS.muted, textDecoration: "none", fontWeight: 500 }}>
                {label}
              </a>
            ))}
          </div>
        </div>

        <Section id="overview" title="Overview" defaultOpen>
          <p>
            This is the KDP Admin dashboard — a unified console for running your self-publishing pipeline across your three imprints. It bundles four working tools plus this help page:
          </p>
          <ul style={{ paddingLeft: 22, margin: "6px 0" }}>
            <li><strong>Dashboard</strong> — the automation console: pipeline status, educational sources, schedule, setup checklist.</li>
            <li><strong>Bulk Listings</strong> — generate up to 10 complete KDP listings at once using Claude.</li>
            <li><strong>Pricing</strong> — Amazon print-cost calculator with margin and revenue projections.</li>
            <li><strong>Upload Assistant</strong> — library of your books with a step-by-step KDP upload checklist and AI optimizer.</li>
            <li><strong>Help</strong> — this page.</li>
          </ul>
          <p>The app is a static React SPA hosted on Cloudflare Workers at <Code>admin.lanternlearn.com</Code>. All persistent state lives in your browser's <Code>localStorage</Code>, scoped per imprint (see below).</p>
        </Section>

        <Section id="imprints" title="Imprints — how the dropdown works">
          <p>
            The dropdown in the top-right corner switches which imprint you're currently working on. Each imprint has its own:
          </p>
          <ul style={{ paddingLeft: 22, margin: "6px 0" }}>
            <li>Book library (Upload Assistant)</li>
            <li>Active educational sources (Dashboard)</li>
            <li>Last-used pricing settings (Pricing)</li>
            <li>Counts shown on the Dashboard (Total Books, This Month)</li>
          </ul>
          <p>
            The Bulk Listings view resets its row batch when you switch imprints (so you don't accidentally mix generations between brands) and includes the imprint name in the Claude prompt so generated pen names and descriptions can be flavored accordingly.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, margin: "14px 0" }}>
            <div style={{ border: "1px solid #a7f3d0", background: "#ecfdf5", borderRadius: 8, padding: "10px 12px" }}>
              <div style={{ fontSize: 18 }}>🦊</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#065f46" }}>Fox & Fern Books</div>
              <div style={{ fontSize: 12, color: COLORS.faint }}>id: <Code>foxfern</Code></div>
            </div>
            <div style={{ border: "1px solid #fbcfe8", background: "#fdf2f8", borderRadius: 8, padding: "10px 12px" }}>
              <div style={{ fontSize: 18 }}>🐇</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#9d174d" }}>Holly & Hare</div>
              <div style={{ fontSize: 12, color: COLORS.faint }}>id: <Code>hollyhare</Code></div>
            </div>
            <div style={{ border: "1px solid #c7d2fe", background: "#eef2ff", borderRadius: 8, padding: "10px 12px" }}>
              <div style={{ fontSize: 18 }}>🚀</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#3730a3" }}>Rocket & Raven</div>
              <div style={{ fontSize: 12, color: COLORS.faint }}>id: <Code>rocketraven</Code></div>
            </div>
          </div>
          <Callout>
            The emoji badges are placeholders. Once you finalize branding, we'll swap them for real logo images — the metadata lives in <Code>IMPRINTS</Code> in <Code>src/App.jsx</Code>.
          </Callout>
        </Section>

        <Section id="dashboard" title="Dashboard — Pipeline, Sources, Schedule, Checklist">
          <p>
            The Dashboard is split into four tabs. Stats at the top ("Total Books", "This Month", "Active Sources", "Last Run") reflect the currently selected imprint.
          </p>
          <p><strong>Pipeline</strong> — visualises the 5-stage automation (Fetch Sources → Niche Select → Content Gen → Build PDF → Canva Cover). The "Run Now" button is a local simulation that flashes the stages; a real run is triggered by your Make.com scenario hitting your webhook server. The webhook URL and secret fields are for your reference when connecting to your server.</p>
          <p><strong>Sources</strong> — the list of educational websites the pipeline will fetch and inject as context into Claude when generating book content. Toggle sources on/off, filter by subject or grade, and use "Quick Add" for common suggestions. Sources are saved per imprint.</p>
          <p><strong>Schedule</strong> — pick a cron cadence. This is informational; the actual schedule lives in your Make.com scenario.</p>
          <p><strong>Checklist</strong> — a static setup checklist for getting the automation wired end-to-end.</p>
        </Section>

        <Section id="listings" title="Bulk Listings">
          <p>
            Enter up to 10 niches (one per row), pick a book type, grade, and audience for each, then click <strong>Generate</strong>. Claude produces a complete KDP-ready listing for each row: title, subtitle, description, 7 keywords, 2 categories, age/grade range, interior/paper/cover specs, suggested price, and a one-line hook.
          </p>
          <p>Each generated listing has a header you can click to expand the full detail card. Every field has a Copy button; "Copy All Fields" grabs the entire listing formatted for pasting into KDP.</p>
          <Callout kind="info">
            <strong>How it talks to Claude:</strong> the page POSTs to <Code>/api/anthropic/messages</Code>, which the Cloudflare Worker proxies to <Code>api.anthropic.com</Code> server-side. The Anthropic API key lives only in a Worker Secret — it is never sent to the browser. The proxy is gated by the same Basic Auth that protects the rest of the dashboard.
          </Callout>
        </Section>

        <Section id="pricing" title="Pricing Optimizer">
          <p>
            Calculator for Amazon paperback printing cost and royalties. Pick book type, trim size, page count, interior (B&W or Color), and marketplace, then enter a list price. The calculator shows:
          </p>
          <ul style={{ paddingLeft: 22, margin: "6px 0" }}>
            <li>Print cost breakdown (fixed + per-page)</li>
            <li>Royalty per sale and margin percentage (green ≥40%, amber ≥25%, red below)</li>
            <li>Four pricing scenarios (Budget / Standard / Premium / High-Value) — click to apply</li>
            <li>Monthly + annual revenue projections at 5/10/25/50/100 sales/month</li>
          </ul>
          <p>Inputs are saved per imprint, so switching back to an imprint restores your last setup.</p>
          <Callout>
            The formulas use Amazon's published 2024 printing costs: $0.85 fixed + $0.012/page B&W, or $0.85 + $0.07/page color. Royalty rate assumes 60% (the standard paperback rate).
          </Callout>
        </Section>

        <Section id="upload" title="Upload Assistant">
          <p>
            Your book library. Each book has its KDP-ready fields (title, subtitle, author, description, 7 keywords, 2 categories, interior/paper/cover specs, age/grade range, price), a status (Pending / Uploaded / Live / Rejected), and free-form notes.
          </p>
          <p><strong>Adding a book:</strong> click <Kbd>+ New Book</Kbd> for a blank form, or <Kbd>↑ Import JSON</Kbd> to paste a <Code>listing.json</Code> produced by your pipeline.</p>
          <p><strong>Workflow:</strong> select a book → Upload Checklist walks you through the KDP web flow step-by-step, pre-filled with that book's values. When all 16 steps are checked, a green button moves the book to "Uploaded." The AI Optimizer rewrites the description, title, keywords, or subtitle using Claude (via the same <Code>/api/anthropic/messages</Code> proxy as Bulk Listings).</p>
          <Callout kind="good">
            Books are stored in your browser's <Code>localStorage</Code> under the key <Code>kdp-books:&lt;imprint-id&gt;</Code>. They are not synced across devices or browsers. For a true backend later, Cloudflare D1 or KV is the natural step up.
          </Callout>
        </Section>

        <Section id="workflows" title="Common workflows">
          <p><strong>Launch a new book end-to-end</strong></p>
          <ol style={{ paddingLeft: 22 }}>
            <li>Pick the right imprint from the dropdown.</li>
            <li>Go to <em>Bulk Listings</em>, enter the niche, generate the listing, copy its JSON or individual fields.</li>
            <li>Go to <em>Pricing</em>, punch in the page count and interior; pick a scenario that hits your target margin.</li>
            <li>Go to <em>Upload Assistant</em>, click <Kbd>+ New Book</Kbd>, paste the fields and set the price from Pricing.</li>
            <li>Expand the book → <em>Upload Checklist</em> → follow the steps on KDP.</li>
            <li>Mark as Uploaded, then Live once Amazon approves.</li>
          </ol>
          <p><strong>Add a new educational source for content generation</strong></p>
          <ol style={{ paddingLeft: 22 }}>
            <li>Dashboard → <em>Sources</em> tab → <Kbd>+ Add Source</Kbd>.</li>
            <li>Paste the URL, give it a display name, tag subjects and grades.</li>
            <li>Toggle it on. Next pipeline run will fetch it and inject it into the content prompt.</li>
          </ol>
        </Section>

        <Section id="limitations" title="Known limitations">
          <ul style={{ paddingLeft: 22 }}>
            <li><strong>Data is per-browser.</strong> localStorage is not synced. If you clear browser data or switch machines, your book library goes with it. Export JSON regularly (roadmap: one-click export/import).</li>
            <li><strong>"Run Now" on the Dashboard is a simulation.</strong> It animates the pipeline stages but doesn't call your webhook server — that happens via your scheduled Make.com scenario.</li>
            <li><strong>Pipeline metrics include mock data.</strong> "Last Run" and the book list in the Pipeline tab are seeded examples until the real pipeline writes its output into this dashboard.</li>
            <li><strong>Checklist items on the Dashboard are informational.</strong> The "done" flags are derived — they don't persist edits.</li>
          </ul>
        </Section>

        <Section id="troubleshoot" title="Troubleshooting">
          <p><strong>A route shows a blank page.</strong> If a direct link like <Code>/listings</Code> returns a hard 404, the SPA fallback isn't active. Check <Code>wrangler.jsonc</Code> in the repo contains <Code>"not_found_handling": "single-page-application"</Code>. Re-deploy.</p>
          <p><strong>Switched imprints and my books look wrong / missing.</strong> Each imprint has its own book library. Check the dropdown, then confirm the status filter at the top of the Upload Assistant is set to <em>All</em>. If you had books before per-imprint scoping was added, they were auto-migrated to Fox & Fern.</p>
          <p><strong>Copy buttons don't work.</strong> Clipboard access requires HTTPS (which production has) or localhost. In an incognito window with very strict permissions, the browser can block writes — try a normal window.</p>
          <p><strong>Dashboard counts show zero.</strong> Expected on a fresh imprint with no books yet. Add a book in the Upload Assistant and the counts will update next time you visit the Dashboard tab.</p>
          <p><strong>Cloudflare deploy is stuck or erroring.</strong> Cloudflare dash → <Code>kdp-admin</Code> → Deployments. The most common error we've seen is <em>"Infinite loop detected" (code 10021)</em> which means a <Code>public/_redirects</Code> file has crept back in — delete it and re-push.</p>
        </Section>

        <Section id="redeploy" title="Redeploy">
          <p>Cloudflare is wired to the GitHub repo <Code>cbrock84/kdp-admin-dashboard</Code>. Any push to <Code>main</Code> triggers a build and deploy automatically (45–90 seconds).</p>
          <Pre>{`# from your working copy
git add <files>
git commit -m "Short description"
git push`}</Pre>
          <p><strong>Watch a deploy:</strong> Cloudflare dash → Workers & Pages → <Code>kdp-admin</Code> → Deployments.</p>
          <p><strong>Roll back:</strong> Deployments tab → three-dot menu on any prior green deploy → "Rollback to this deployment." No rebuild — instant.</p>
        </Section>

        <Section id="auth" title="Access & security">
          <p>The dashboard lives at <Code>admin.lanternlearn.com</Code>. Every request — UI and <Code>/api/*</Code> alike — passes through a Cloudflare Worker (<Code>worker/index.js</Code>) that enforces <strong>HTTP Basic Auth</strong> before anything else runs. The Worker fails closed if its credential secrets are missing.</p>
          <p><strong>Credentials</strong> live in Worker Secrets, never in the repo:</p>
          <ul style={{ paddingLeft: 22 }}>
            <li><Code>BASIC_AUTH_USER</Code></li>
            <li><Code>BASIC_AUTH_PASS</Code></li>
            <li><Code>ANTHROPIC_API_KEY</Code> (used by the proxy at <Code>/api/anthropic/messages</Code>)</li>
          </ul>
          <p>To rotate or change them: Cloudflare dash → Workers & Pages → <Code>kdp-admin</Code> → Settings → Variables and Secrets → click the secret → <em>Edit</em> (or remove + re-add) → Deploy. Changes take effect within a few seconds; existing browser sessions stay logged in until the cached creds expire.</p>
          <Callout kind="good">
            The Anthropic API key is only ever sent from the Worker upstream — the React bundle has no notion of it. The proxy only forwards POSTs to <Code>/v1/messages</Code> (no other endpoints).
          </Callout>
          <Callout kind="warn">
            Basic Auth has no audit trail. If you need per-user logs or SSO down the road, swap the Worker gate for Cloudflare Access.
          </Callout>
        </Section>

        <Section id="contact" title="Contact">
          <p>
            Owner: <strong>Chris Brock</strong> · <a href="mailto:chris.brock@drummond.com" style={{ color: COLORS.accent }}>chris.brock@drummond.com</a>
          </p>
          <p>
            Repo: <a href="https://github.com/cbrock84/kdp-admin-dashboard" target="_blank" rel="noreferrer" style={{ color: COLORS.accent }}>github.com/cbrock84/kdp-admin-dashboard</a> (private)
          </p>
          <p>
            Source of truth for deployment specifics: <Code>DASHBOARD_DEPLOYMENT.md</Code> in the repo root.
          </p>
        </Section>
      </div>
    </div>
  );
}

