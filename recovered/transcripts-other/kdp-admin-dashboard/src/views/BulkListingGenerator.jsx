import { useState, useCallback, useEffect } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────
const BOOK_TYPES = ["puzzle", "activity", "workbook"];
const GRADES     = ["Pre-K", "Kindergarten", "1st Grade", "2nd Grade", "3rd Grade", "4th Grade", "5th Grade", "All Ages"];
const AUDIENCES  = ["General", "Homeschool", "Gifted", "ESL/ELL", "Summer Review", "Test Prep"];

const STATUS = { idle: "idle", loading: "loading", done: "done", error: "error" };

// ── Claude call ───────────────────────────────────────────────────────────────
async function generateListing(niche, bookType, grade, audience, imprintLabel) {
  const system = "You are an Amazon KDP publishing expert. Respond ONLY with valid JSON. No markdown, no backticks.";
  const prompt = `Generate a complete Amazon KDP listing for a ${bookType} book.
Niche/topic: "${niche}"
Grade: ${grade}
Audience: ${audience}
${imprintLabel ? `Publisher imprint: ${imprintLabel}` : ""}

Return a JSON object with exactly these keys:
  "title"       - KDP title, max 200 chars, include top keywords
  "subtitle"    - compelling subtitle, max 200 chars
  "author"      - pen name suggestion for this niche
  "description" - 200-word Amazon description, SEO-optimized, no HTML
  "keywords"    - array of exactly 7 keyword strings, each max 50 chars
  "categories"  - array of 2 Amazon Browse Node category paths
  "age_min"     - integer minimum age
  "age_max"     - integer maximum age
  "grade_min"   - grade string e.g. "K"
  "grade_max"   - grade string e.g. "5"
  "interior"    - "Black & White" or "Color"
  "paper"       - "White" or "Cream"
  "cover_finish"- "Matte" or "Glossy"
  "price"       - suggested retail price as string e.g. "9.99"
  "hook"        - one punchy sentence hook for ads/social (max 15 words)`;

  // Call the same-origin proxy (`worker/index.js`) instead of api.anthropic.com
  // directly — that path injects the ANTHROPIC_API_KEY server-side and works
  // around the CORS wall on api.anthropic.com.
  const r = await fetch("/api/anthropic/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1500,
      system,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!r.ok) {
    // Surface the proxy/upstream error message so it shows up in the row's
    // error pill instead of an opaque "Unexpected token" JSON-parse failure.
    const errText = await r.text().catch(() => "");
    let detail = errText;
    try {
      const parsed = JSON.parse(errText);
      detail = parsed?.error?.message || errText;
    } catch {}
    throw new Error(`Anthropic call failed (${r.status}): ${detail.slice(0, 240)}`);
  }
  const d = await r.json();
  const raw = d.content?.[0]?.text?.replace(/```json|```/g, "").trim();
  if (!raw) throw new Error("Empty response from Claude");
  return JSON.parse(raw);
}

// ── Copy util ─────────────────────────────────────────────────────────────────
function useCopy() {
  const [copied, setCopied] = useState({});
  const copy = useCallback((key, text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(c => ({ ...c, [key]: true }));
      setTimeout(() => setCopied(c => ({ ...c, [key]: false })), 1500);
    });
  }, []);
  return { copied, copy };
}

// ── Single listing card ───────────────────────────────────────────────────────
function ListingCard({ listing, index, niche }) {
  const [expanded, setExpanded] = useState(false);
  const { copied, copy } = useCopy();

  const Btn = ({ k, text, label }) => (
    <button onClick={() => copy(k, text)} style={{
      padding: "3px 8px", borderRadius: 4, border: "1px solid #d1d5db",
      background: copied[k] ? "#d1fae5" : "#f9fafb",
      color: copied[k] ? "#065f46" : "#374151",
      fontSize: 12, cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s",
    }}>{copied[k] ? "✓ Copied" : label || "Copy"}</button>
  );

  const Field = ({ label, value, limit, mono }) => (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: "#374151", letterSpacing: 0.5 }}>{label}</span>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {limit && <span style={{ fontSize: 12, color: value?.length > limit ? "#ef4444" : "#4b5563" }}>{(value || "").length}/{limit}</span>}
          <Btn k={`${index}-${label}`} text={value || ""} />
        </div>
      </div>
      <div style={{
        background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 5,
        padding: "7px 10px", fontSize: 13, color: "#1f2937", lineHeight: 1.5,
        fontFamily: mono ? "monospace" : "inherit",
      }}>{value}</div>
    </div>
  );

  return (
    <div style={{ border: "1px solid #e5e7eb", borderRadius: 10, overflow: "hidden", marginBottom: 16 }}>
      {/* Header */}
      <div style={{ background: "#1e3a8a", padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", cursor: "pointer" }} onClick={() => setExpanded(!expanded)}>
        <div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginBottom: 3 }}>#{index + 1} — {niche}</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "white", lineHeight: 1.3 }}>{listing.title}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 3 }}>{listing.subtitle}</div>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0, marginLeft: 12 }}>
          <span style={{ fontSize: 14, fontWeight: 800, color: "#fbbf24" }}>${listing.price}</span>
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 18 }}>{expanded ? "▲" : "▼"}</span>
        </div>
      </div>

      {/* Quick stats bar */}
      <div style={{ background: "#f8fafc", borderBottom: "1px solid #e5e7eb", padding: "8px 16px", display: "flex", gap: 16, flexWrap: "wrap" }}>
        {[
          ["Author", listing.author],
          ["Ages", `${listing.age_min}–${listing.age_max}`],
          ["Grade", `${listing.grade_min}–${listing.grade_max}`],
          ["Interior", listing.interior],
          ["Cover", listing.cover_finish],
        ].map(([l, v]) => (
          <div key={l} style={{ fontSize: 12 }}>
            <span style={{ color: "#4b5563" }}>{l}: </span>
            <span style={{ fontWeight: 700, color: "#374151" }}>{v}</span>
          </div>
        ))}
        <div style={{ marginLeft: "auto" }}>
          <Btn k={`${index}-all`} label="📋 Copy All Fields" text={`TITLE:\n${listing.title}\n\nSUBTITLE:\n${listing.subtitle}\n\nAUTHOR:\n${listing.author}\n\nDESCRIPTION:\n${listing.description}\n\nKEYWORDS:\n${listing.keywords?.join("\n")}\n\nCATEGORIES:\n${listing.categories?.join("\n")}\n\nPRICE: $${listing.price}\nAGES: ${listing.age_min}–${listing.age_max}\nGRADES: ${listing.grade_min}–${listing.grade_max}\nINTERIOR: ${listing.interior}\nPAPER: ${listing.paper}\nCOVER: ${listing.cover_finish}`} />
        </div>
      </div>

      {/* Hook */}
      {listing.hook && (
        <div style={{ padding: "8px 16px", background: "#fffbeb", borderBottom: "1px solid #fef3c7", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, color: "#92400e", fontStyle: "italic" }}>💡 "{listing.hook}"</span>
          <Btn k={`${index}-hook`} text={listing.hook} label="Copy Hook" />
        </div>
      )}

      {/* Expanded fields */}
      {expanded && (
        <div style={{ padding: 16 }}>
          <Field label="TITLE (max 200)" value={listing.title} limit={200} />
          <Field label="SUBTITLE (max 200)" value={listing.subtitle} limit={200} />
          <Field label="DESCRIPTION" value={listing.description} limit={4000} />

          <div style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 6, letterSpacing: 0.5 }}>KEYWORDS — 7 Fields</div>
            {(listing.keywords || []).map((kw, i) => (
              <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 5 }}>
                <span style={{ fontSize: 12, color: "#4b5563", width: 16 }}>{i + 1}.</span>
                <div style={{ flex: 1, background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 5, padding: "5px 10px", fontSize: 13, color: "#1f2937" }}>{kw}</div>
                <span style={{ fontSize: 12, color: kw?.length > 48 ? "#ef4444" : "#4b5563" }}>{kw?.length}/50</span>
                <Btn k={`${index}-kw${i}`} text={kw} />
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 6, letterSpacing: 0.5 }}>CATEGORIES</div>
            {(listing.categories || []).map((cat, i) => (
              <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 5 }}>
                <span style={{ fontSize: 12, color: "#4b5563", width: 16 }}>{i + 1}.</span>
                <div style={{ flex: 1, background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 5, padding: "5px 10px", fontSize: 13, color: "#1f2937" }}>{cat}</div>
                <Btn k={`${index}-cat${i}`} text={cat} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Niche input row ───────────────────────────────────────────────────────────
function NicheRow({ index, value, bookType, grade, audience, onChange, onChangeType, onChangeGrade, onChangeAudience, status, onRemove }) {
  const s = STATUS;
  const statusIcon = { [s.idle]: "", [s.loading]: "⏳", [s.done]: "✅", [s.error]: "❌" }[status] || "";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 100px 110px 130px 32px", gap: 6, marginBottom: 8, alignItems: "center" }}>
      <div style={{ position: "relative" }}>
        <input value={value} onChange={e => onChange(e.target.value)} placeholder={`Niche ${index + 1} — e.g. "Ocean math workbook 3rd grade"`}
          style={{ width: "100%", padding: "8px 10px 8px 28px", borderRadius: 6, border: "1px solid #d1d5db", fontSize: 13, fontFamily: "inherit", boxSizing: "border-box" }} />
        <span style={{ position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", fontSize: 14 }}>{statusIcon || `${index + 1}.`}</span>
      </div>
      <select value={bookType} onChange={e => onChangeType(e.target.value)} style={{ padding: "7px 6px", borderRadius: 6, border: "1px solid #d1d5db", fontSize: 12, background: "#fff", fontFamily: "inherit" }}>
        {BOOK_TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
      </select>
      <select value={grade} onChange={e => onChangeGrade(e.target.value)} style={{ padding: "7px 6px", borderRadius: 6, border: "1px solid #d1d5db", fontSize: 12, background: "#fff", fontFamily: "inherit" }}>
        {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
      </select>
      <select value={audience} onChange={e => onChangeAudience(e.target.value)} style={{ padding: "7px 6px", borderRadius: 6, border: "1px solid #d1d5db", fontSize: 12, background: "#fff", fontFamily: "inherit" }}>
        {AUDIENCES.map(a => <option key={a} value={a}>{a}</option>)}
      </select>
      <button onClick={onRemove} style={{ width: 32, height: 32, borderRadius: 6, border: "1px solid #fca5a5", background: "#fef2f2", color: "#ef4444", fontSize: 16, cursor: "pointer", fontFamily: "inherit", lineHeight: 1 }}>×</button>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
const mkRow = (i) => ({ id: `r${i}${Date.now()}`, niche: "", bookType: "workbook", grade: "3rd Grade", audience: "General", status: STATUS.idle, listing: null, error: null });

export default function BulkListingGenerator({ imprint }) {
  const imprintId = imprint?.id || "foxfern";
  const [rows, setRows]       = useState(() => Array.from({ length: 5 }, (_, i) => mkRow(i)));
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });

  // Reset the batch when the user switches imprint — different imprint, different batch.
  useEffect(() => {
    setRows(Array.from({ length: 5 }, (_, i) => mkRow(i)));
    setRunning(false);
    setProgress({ done: 0, total: 0 });
  }, [imprintId]);

  const updateRow = (id, patch) => setRows(rs => rs.map(r => r.id === id ? { ...r, ...patch } : r));

  const addRow = () => setRows(rs => [...rs, mkRow(rs.length)]);

  const removeRow = (id) => setRows(rs => rs.filter(r => r.id !== id));

  const generate = async () => {
    const targets = rows.filter(r => r.niche.trim());
    if (!targets.length) return;
    setRunning(true);
    setProgress({ done: 0, total: targets.length });

    // Set all targets to loading
    targets.forEach(r => updateRow(r.id, { status: STATUS.loading, listing: null, error: null }));

    // Run up to 3 in parallel
    const CONCURRENCY = 3;
    let idx = 0;
    const queue = [...targets];

    const runNext = async () => {
      while (queue.length > 0) {
        const row = queue.shift();
        try {
          const listing = await generateListing(row.niche, row.bookType, row.grade, row.audience, imprint?.label);
          updateRow(row.id, { status: STATUS.done, listing });
        } catch (e) {
          updateRow(row.id, { status: STATUS.error, error: e.message });
        }
        setProgress(p => ({ ...p, done: p.done + 1 }));
      }
    };

    await Promise.all(Array.from({ length: CONCURRENCY }, runNext));
    setRunning(false);
  };

  const copyAll = () => {
    const done = rows.filter(r => r.listing);
    const text = done.map((r, i) => [
      `========== BOOK ${i + 1}: ${r.niche} ==========`,
      `TITLE: ${r.listing.title}`,
      `SUBTITLE: ${r.listing.subtitle}`,
      `AUTHOR: ${r.listing.author}`,
      `PRICE: $${r.listing.price}`,
      `\nDESCRIPTION:\n${r.listing.description}`,
      `\nKEYWORDS:\n${r.listing.keywords?.join("\n")}`,
      `\nCATEGORIES:\n${r.listing.categories?.join("\n")}`,
      `\nSPECS: Ages ${r.listing.age_min}–${r.listing.age_max} | Grades ${r.listing.grade_min}–${r.listing.grade_max} | ${r.listing.interior} | ${r.listing.paper} Paper | ${r.listing.cover_finish} Cover`,
    ].join("\n")).join("\n\n");
    navigator.clipboard.writeText(text);
  };

  const doneCount    = rows.filter(r => r.status === STATUS.done).length;
  const pendingCount = rows.filter(r => r.niche.trim() && r.status === STATUS.idle).length;

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <style>{`* { box-sizing: border-box; margin: 0; padding: 0; } ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 3px; }`}</style>

      {/* Header */}
      <div style={{ background: "#1e3a8a", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800, color: "white", letterSpacing: -0.5, display: "flex", alignItems: "center", gap: 10 }}>
            <span>Bulk KDP Listing Generator</span>
            {imprint && (
              <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 9px", borderRadius: 12, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}>
                {imprint.icon}  {imprint.label}
              </span>
            )}
          </div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>Enter up to 10 niches → generate complete KDP-ready listings with Claude AI</div>
        </div>
        {doneCount > 0 && (
          <button onClick={copyAll} style={{ padding: "8px 16px", borderRadius: 7, border: "none", background: "#f59e0b", color: "#000", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            📋 Copy All {doneCount} Listings
          </button>
        )}
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 20px" }}>

        {/* Input section */}
        <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e7eb", padding: 20, marginBottom: 24 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 100px 110px 130px 32px", gap: 6, marginBottom: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#4b5563", letterSpacing: 0.5 }}>NICHE / TOPIC</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#4b5563", letterSpacing: 0.5 }}>TYPE</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#4b5563", letterSpacing: 0.5 }}>GRADE</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#4b5563", letterSpacing: 0.5 }}>AUDIENCE</div>
            <div/>
          </div>

          {rows.map((row, i) => (
            <NicheRow
              key={row.id} index={i} value={row.niche} bookType={row.bookType} grade={row.grade} audience={row.audience}
              status={row.status}
              onChange={v => updateRow(row.id, { niche: v })}
              onChangeType={v => updateRow(row.id, { bookType: v })}
              onChangeGrade={v => updateRow(row.id, { grade: v })}
              onChangeAudience={v => updateRow(row.id, { audience: v })}
              onRemove={() => removeRow(row.id)}
            />
          ))}

          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            {rows.length < 10 && (
              <button onClick={addRow} style={{ padding: "8px 16px", borderRadius: 6, border: "1px solid #d1d5db", background: "#f9fafb", fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>
                + Add Row
              </button>
            )}
            <button onClick={generate} disabled={running || !pendingCount}
              style={{ flex: 1, padding: "10px", borderRadius: 7, border: "none", background: running || !pendingCount ? "#d1d5db" : "#1e3a8a", color: running || !pendingCount ? "#4b5563" : "white", fontSize: 14, fontWeight: 700, cursor: running || !pendingCount ? "not-allowed" : "pointer", fontFamily: "inherit", transition: "all 0.2s" }}>
              {running ? `⚡ Generating ${progress.done}/${progress.total}...` : `⚡ Generate ${pendingCount || rows.filter(r => r.niche.trim()).length} Listings`}
            </button>
          </div>

          {running && (
            <div style={{ marginTop: 12 }}>
              <div style={{ background: "#e0e7ff", borderRadius: 4, height: 6 }}>
                <div style={{ background: "#1e3a8a", height: "100%", borderRadius: 4, width: `${(progress.done / Math.max(progress.total, 1)) * 100}%`, transition: "width 0.4s" }}/>
              </div>
              <div style={{ fontSize: 12, color: "#374151", marginTop: 4, textAlign: "center" }}>Running 3 in parallel — takes ~10-20 seconds per listing</div>
            </div>
          )}
        </div>

        {/* Results */}
        {rows.some(r => r.listing) && (
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#374151", marginBottom: 14 }}>
              ✅ {doneCount} listing{doneCount !== 1 ? "s" : ""} generated — click any to expand all fields
            </div>
            {rows.filter(r => r.listing).map((row, i) => (
              <ListingCard key={row.id} listing={row.listing} index={i} niche={row.niche} />
            ))}
          </div>
        )}

        {rows.some(r => r.status === STATUS.error) && (
          <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: 8, padding: 12, marginTop: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#991b1b", marginBottom: 6 }}>Some listings failed:</div>
            {rows.filter(r => r.status === STATUS.error).map(r => (
              <div key={r.id} style={{ fontSize: 12, color: "#7f1d1d" }}>• {r.niche}: {r.error}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

