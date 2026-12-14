import { useState, useEffect, useCallback } from "react";

// ── Helpers ───────────────────────────────────────────────────────────────────
const uid = () => Math.random().toString(36).slice(2, 9);
const today = () => new Date().toISOString().slice(0, 10);

const BOOK_TYPES = ["puzzle", "activity", "workbook"];
const STATUSES   = ["pending", "uploaded", "live", "rejected"];
const STATUS_META = {
  pending:  { color: "#f59e0b", bg: "#fffbeb", label: "Pending Upload" },
  uploaded: { color: "#3b82f6", bg: "#eff6ff", label: "Uploaded / In Review" },
  live:     { color: "#10b981", bg: "#ecfdf5", label: "Live on Amazon" },
  rejected: { color: "#ef4444", bg: "#fef2f2", label: "Needs Revision" },
};

const EMPTY_BOOK = {
  id: "", title: "", subtitle: "", author: "", description: "",
  keywords: ["", "", "", "", "", "", ""],
  categories: ["", ""],
  interior: "Black & White", paper: "White", cover_finish: "Matte",
  age_min: 4, age_max: 10, grade_min: "K", grade_max: "5",
  price: "9.99", book_type: "workbook",
  status: "pending", canva_url: "", notes: "", created: today(),
};

// ── Storage helpers (localStorage-backed, scoped per imprint) ────────────────
// One-time migration: if legacy `kdp-books` exists, move it to Fox & Fern's
// namespace so existing data isn't lost when imprint scoping is introduced.
function maybeMigrateLegacyBooks() {
  try {
    const legacy = localStorage.getItem("kdp-books");
    if (!legacy) return;
    const legacyTarget = "kdp-books:foxfern";
    if (!localStorage.getItem(legacyTarget)) {
      localStorage.setItem(legacyTarget, legacy);
    }
    localStorage.removeItem("kdp-books");
  } catch {}
}

async function loadBooks(imprintId) {
  maybeMigrateLegacyBooks();
  try {
    const raw = localStorage.getItem(`kdp-books:${imprintId}`);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}
async function saveBooks(imprintId, books) {
  try { localStorage.setItem(`kdp-books:${imprintId}`, JSON.stringify(books)); } catch {}
}

// ── Claude API call ───────────────────────────────────────────────────────────
async function callClaude(prompt, system = "") {
  const body = {
    model: "claude-sonnet-4-20250514",
    max_tokens: 1000,
    messages: [{ role: "user", content: prompt }],
  };
  if (system) body.system = system;
  // Same-origin proxy — see worker/index.js. The browser bundle never sees
  // the API key, and we're not blocked by CORS on api.anthropic.com.
  const r = await fetch("/api/anthropic/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) {
    const errText = await r.text().catch(() => "");
    let detail = errText;
    try {
      const parsed = JSON.parse(errText);
      detail = parsed?.error?.message || errText;
    } catch {}
    throw new Error(`Anthropic call failed (${r.status}): ${detail.slice(0, 240)}`);
  }
  const d = await r.json();
  return d.content?.[0]?.text || "";
}

// ── Copy button ───────────────────────────────────────────────────────────────
function CopyBtn({ text, small }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <button onClick={copy} style={{
      padding: small ? "2px 8px" : "4px 10px",
      borderRadius: 4, border: "1px solid #d1d5db",
      background: copied ? "#d1fae5" : "#f9fafb",
      color: copied ? "#065f46" : "#374151",
      fontSize: small ? 10 : 11, cursor: "pointer",
      fontFamily: "inherit", transition: "all 0.15s", flexShrink: 0,
    }}>
      {copied ? "✓" : "Copy"}
    </button>
  );
}

// ── Field row ─────────────────────────────────────────────────────────────────
function FieldRow({ label, value, multiline, limit, note }) {
  const over = limit && value && value.length > limit;
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: "#374151", letterSpacing: 0.3 }}>{label}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {limit && <span style={{ fontSize: 12, color: over ? "#ef4444" : "#4b5563" }}>{(value || "").length}/{limit}</span>}
          <CopyBtn text={value || ""} small />
        </div>
      </div>
      {note && <div style={{ fontSize: 12, color: "#4b5563", marginBottom: 4 }}>{note}</div>}
      <div style={{
        background: "#f9fafb", border: `1px solid ${over ? "#fca5a5" : "#e5e7eb"}`,
        borderRadius: 6, padding: "8px 10px", fontSize: 14, color: "#1f2937",
        fontFamily: "inherit", lineHeight: 1.5,
        minHeight: multiline ? 80 : "auto", whiteSpace: multiline ? "pre-wrap" : "normal",
        wordBreak: "break-word",
      }}>
        {value || <span style={{ color: "#4b5563" }}>—</span>}
      </div>
    </div>
  );
}

// ── Optimize with Claude ──────────────────────────────────────────────────────
function OptimizerPanel({ book, onUpdate }) {
  const [loading, setLoading] = useState(false);
  const [field, setField]     = useState("description");
  const [result, setResult]   = useState("");
  const [error, setError]     = useState("");

  const FIELDS = [
    { key: "description",  label: "Description",  prompt: `Rewrite this KDP book description to be more compelling and SEO-optimized. Keep it 150-250 words. Book: "${book.title}" — "${book.subtitle}". Current description: ${book.description}` },
    { key: "title",        label: "Title",        prompt: `Suggest 3 improved KDP book titles (max 200 chars each) for this book. Current: "${book.title}". Subtitle: "${book.subtitle}". Book type: ${book.book_type}. Make them more SEO-friendly and clickable. Return as a numbered list.` },
    { key: "keywords",     label: "Keywords",     prompt: `Generate 7 Amazon KDP keyword strings (each max 50 chars) for: "${book.title}" — a ${book.book_type} book. Focus on buyer-intent, long-tail phrases. Return as a numbered list, one per line.` },
    { key: "subtitle",     label: "Subtitle",     prompt: `Suggest 3 improved KDP subtitles (max 200 chars each) for: "${book.title}". Current subtitle: "${book.subtitle}". Book type: ${book.book_type}. Return as a numbered list.` },
  ];

  const run = async () => {
    setLoading(true); setError(""); setResult("");
    const f = FIELDS.find(x => x.key === field);
    try {
      const text = await callClaude(f.prompt, "You are a KDP publishing expert. Be direct and concise.");
      setResult(text);
    } catch (e) { setError("API call failed — check your connection."); }
    setLoading(false);
  };

  const applyDescription = () => {
    if (field === "description" && result) onUpdate({ ...book, description: result });
  };

  return (
    <div style={{ background: "#fafafa", border: "1px solid #e5e7eb", borderRadius: 8, padding: 16, marginTop: 16 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 10 }}>⚡ AI Optimizer</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        <select value={field} onChange={e => setField(e.target.value)} style={{ flex: 1, padding: "6px 8px", borderRadius: 5, border: "1px solid #d1d5db", fontSize: 13, background: "#fff", fontFamily: "inherit" }}>
          {FIELDS.map(f => <option key={f.key} value={f.key}>{f.label}</option>)}
        </select>
        <button onClick={run} disabled={loading} style={{ padding: "6px 14px", borderRadius: 5, border: "none", background: loading ? "#d1d5db" : "#2563eb", color: "white", fontSize: 13, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", fontFamily: "inherit" }}>
          {loading ? "..." : "Optimize"}
        </button>
      </div>
      {error && <div style={{ fontSize: 12, color: "#ef4444", marginBottom: 8 }}>{error}</div>}
      {result && (
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 6, padding: 10 }}>
          <div style={{ fontSize: 13, color: "#374151", whiteSpace: "pre-wrap", lineHeight: 1.6, marginBottom: 8 }}>{result}</div>
          <div style={{ display: "flex", gap: 6 }}>
            <CopyBtn text={result} />
            {field === "description" && <button onClick={applyDescription} style={{ padding: "3px 10px", borderRadius: 4, border: "1px solid #10b981", background: "#ecfdf5", color: "#065f46", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>Apply to Book</button>}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Import JSON panel ─────────────────────────────────────────────────────────
function ImportPanel({ onImport, onClose }) {
  const [json, setJson]   = useState("");
  const [error, setError] = useState("");

  const handle = () => {
    try {
      const data = JSON.parse(json);
      const book = {
        id: uid(),
        title:        data.title        || "",
        subtitle:     data.subtitle     || "",
        author:       data.author       || "",
        description:  data.description  || "",
        keywords:     Array.isArray(data.keywords) ? [...data.keywords, ...Array(7).fill("")].slice(0, 7) : Array(7).fill(""),
        categories:   Array.isArray(data.categories) ? [...data.categories, "", ""].slice(0, 2) : ["", ""],
        interior:     data.interior     || "Black & White",
        paper:        data.paper        || "White",
        cover_finish: data.cover_finish || "Matte",
        age_min:      data.age_range?.min || 4,
        age_max:      data.age_range?.max || 10,
        grade_min:    data.grade_range?.min || "K",
        grade_max:    data.grade_range?.max || "5",
        price:        "9.99",
        book_type:    "workbook",
        status:       "pending",
        canva_url:    "",
        notes:        "",
        created:      today(),
      };
      onImport(book);
    } catch { setError("Invalid JSON — paste the contents of your listing.json file."); }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16 }}>
      <div style={{ background: "#fff", borderRadius: 12, padding: 24, width: "100%", maxWidth: 520, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
          <span style={{ fontSize: 15, fontWeight: 700 }}>Import listing.json</span>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#374151" }}>×</button>
        </div>
        <p style={{ fontSize: 14, color: "#374151", marginBottom: 12 }}>Paste the contents of any <code>listing.json</code> file from your KDP pipeline output folder.</p>
        <textarea
          value={json} onChange={e => setJson(e.target.value)}
          placeholder='{"title": "...", "subtitle": "...", ...}'
          style={{ width: "100%", height: 180, padding: 10, borderRadius: 6, border: "1px solid #d1d5db", fontSize: 13, fontFamily: "monospace", resize: "vertical", boxSizing: "border-box" }}
        />
        {error && <div style={{ fontSize: 13, color: "#ef4444", marginTop: 6 }}>{error}</div>}
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button onClick={onClose} style={{ flex: 1, padding: 9, borderRadius: 6, border: "1px solid #d1d5db", background: "#f9fafb", fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
          <button onClick={handle} style={{ flex: 2, padding: 9, borderRadius: 6, border: "none", background: "#2563eb", color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Import Book</button>
        </div>
      </div>
    </div>
  );
}

// ── Book Form (edit mode) ─────────────────────────────────────────────────────
function BookForm({ book, onChange, onSave, onCancel }) {
  const set = (k, v) => onChange({ ...book, [k]: v });
  const setKw = (i, v) => { const kw = [...book.keywords]; kw[i] = v; onChange({ ...book, keywords: kw }); };
  const setCat = (i, v) => { const c = [...book.categories]; c[i] = v; onChange({ ...book, categories: c }); };

  const inp = (label, k, placeholder, maxLen) => (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
        <label style={{ fontSize: 12, fontWeight: 700, color: "#374151" }}>{label}</label>
        {maxLen && <span style={{ fontSize: 12, color: book[k]?.length > maxLen ? "#ef4444" : "#4b5563" }}>{(book[k] || "").length}/{maxLen}</span>}
      </div>
      <input value={book[k] || ""} onChange={e => set(k, e.target.value)} placeholder={placeholder}
        style={{ width: "100%", padding: "7px 10px", borderRadius: 5, border: `1px solid ${book[k]?.length > maxLen ? "#fca5a5" : "#d1d5db"}`, fontSize: 13, fontFamily: "inherit", boxSizing: "border-box" }}
      />
    </div>
  );

  return (
    <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e7eb", padding: 20 }}>
      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: "#111827" }}>✏️ Edit Book</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ gridColumn: "1/-1" }}>{inp("Title", "title", "Book title...", 200)}</div>
        <div style={{ gridColumn: "1/-1" }}>{inp("Subtitle", "subtitle", "Compelling subtitle...", 200)}</div>
        {inp("Author / Pen Name", "author", "Author name...", 100)}
        {inp("Retail Price ($)", "price", "9.99")}
        <div style={{ gridColumn: "1/-1" }}>
          <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 3 }}>Description</label>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 3 }}>
            <span style={{ fontSize: 12, color: (book.description || "").length > 4000 ? "#ef4444" : "#4b5563" }}>{(book.description || "").length}/4000</span>
          </div>
          <textarea value={book.description || ""} onChange={e => set("description", e.target.value)} rows={5}
            style={{ width: "100%", padding: "8px 10px", borderRadius: 5, border: "1px solid #d1d5db", fontSize: 13, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" }}
          />
        </div>
        <div style={{ gridColumn: "1/-1" }}>
          <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 6 }}>Keywords (7 fields)</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {book.keywords.map((kw, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ fontSize: 12, color: "#4b5563", width: 14 }}>{i+1}.</span>
                <input value={kw} onChange={e => setKw(i, e.target.value)} placeholder={`Keyword ${i+1}...`} maxLength={50}
                  style={{ flex: 1, padding: "5px 8px", borderRadius: 4, border: "1px solid #d1d5db", fontSize: 12, fontFamily: "inherit" }}
                />
              </div>
            ))}
          </div>
        </div>
        <div>
          <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 3 }}>Category 1</label>
          <input value={book.categories[0]} onChange={e => setCat(0, e.target.value)} placeholder="Books > Children's Books > ..."
            style={{ width: "100%", padding: "6px 8px", borderRadius: 4, border: "1px solid #d1d5db", fontSize: 12, fontFamily: "inherit" }}
          />
        </div>
        <div>
          <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 3 }}>Category 2</label>
          <input value={book.categories[1]} onChange={e => setCat(1, e.target.value)} placeholder="Books > Children's Books > ..."
            style={{ width: "100%", padding: "6px 8px", borderRadius: 4, border: "1px solid #d1d5db", fontSize: 12, fontFamily: "inherit" }}
          />
        </div>
        {inp("Canva Cover URL", "canva_url", "https://www.canva.com/design/...")}
        <div>
          <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 3 }}>Status</label>
          <select value={book.status} onChange={e => set("status", e.target.value)} style={{ width: "100%", padding: "6px 8px", borderRadius: 4, border: "1px solid #d1d5db", fontSize: 13, background: "#fff", fontFamily: "inherit" }}>
            {STATUSES.map(s => <option key={s} value={s}>{STATUS_META[s].label}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 3 }}>Book Type</label>
          <select value={book.book_type} onChange={e => set("book_type", e.target.value)} style={{ width: "100%", padding: "6px 8px", borderRadius: 4, border: "1px solid #d1d5db", fontSize: 13, background: "#fff", fontFamily: "inherit" }}>
            {BOOK_TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
          </select>
        </div>
        <div style={{ gridColumn: "1/-1" }}>
          <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 3 }}>Notes</label>
          <textarea value={book.notes || ""} onChange={e => set("notes", e.target.value)} rows={2} placeholder="Internal notes..."
            style={{ width: "100%", padding: "7px 10px", borderRadius: 5, border: "1px solid #d1d5db", fontSize: 13, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" }}
          />
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: 9, borderRadius: 6, border: "1px solid #d1d5db", background: "#f9fafb", fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
        <button onClick={onSave} style={{ flex: 2, padding: 9, borderRadius: 6, border: "none", background: "#2563eb", color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>💾 Save Book</button>
      </div>
    </div>
  );
}

// ── Upload Checklist ──────────────────────────────────────────────────────────
function UploadChecklist({ book, onStatusChange }) {
  const [checks, setChecks] = useState({});
  const toggle = k => setChecks(c => ({ ...c, [k]: !c[k] }));
  const steps = [
    { k: "login",    label: "Log in to KDP (kdp.amazon.com)" },
    { k: "new",      label: "Click Paperback → + Paperback" },
    { k: "language", label: "Set Language to English" },
    { k: "title",    label: `Paste title: "${book.title}"` },
    { k: "subtitle", label: "Paste subtitle" },
    { k: "author",   label: `Set author: "${book.author}"` },
    { k: "desc",     label: "Paste description into the editor" },
    { k: "keywords", label: "Paste all 7 keyword strings" },
    { k: "cats",     label: "Set 2 categories" },
    { k: "age",      label: `Set age range: ${book.age_min}–${book.age_max}` },
    { k: "grade",    label: `Set grade range: ${book.grade_min}–${book.grade_max}` },
    { k: "interior", label: `Upload interior.pdf (${book.interior}, ${book.paper} paper)` },
    { k: "cover",    label: "Upload cover PDF (from Canva, KDP trim size)" },
    { k: "preview",  label: "Click Launch Previewer → review all pages" },
    { k: "price",    label: `Set price: $${book.price}` },
    { k: "publish",  label: "Click Publish → confirm" },
  ];
  const done = steps.filter(s => checks[s.k]).length;

  return (
    <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 8, padding: 16, marginTop: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#166534" }}>📋 Upload Checklist</span>
        <span style={{ fontSize: 12, color: "#166534" }}>{done}/{steps.length} steps</span>
      </div>
      <div style={{ background: "#d1fae5", borderRadius: 4, height: 6, marginBottom: 12 }}>
        <div style={{ background: "#10b981", height: "100%", borderRadius: 4, width: `${(done / steps.length) * 100}%`, transition: "width 0.3s" }}/>
      </div>
      {steps.map(s => (
        <div key={s.k} onClick={() => toggle(s.k)} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "5px 0", cursor: "pointer" }}>
          <span style={{ fontSize: 14, color: checks[s.k] ? "#10b981" : "#d1fae5", flexShrink: 0, marginTop: 1 }}>{checks[s.k] ? "✓" : "○"}</span>
          <span style={{ fontSize: 13, color: checks[s.k] ? "#4b5563" : "#374151", textDecoration: checks[s.k] ? "line-through" : "none" }}>{s.label}</span>
        </div>
      ))}
      {done === steps.length && (
        <button onClick={() => onStatusChange("uploaded")} style={{ width: "100%", marginTop: 12, padding: 9, borderRadius: 6, border: "none", background: "#10b981", color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
          ✅ Mark as Uploaded
        </button>
      )}
    </div>
  );
}

// ── Book Detail Panel ─────────────────────────────────────────────────────────
function BookDetail({ book, onEdit, onStatusChange, onDelete }) {
  const [showChecklist, setShowChecklist] = useState(false);
  const [showOptimizer, setShowOptimizer] = useState(false);
  const sm = STATUS_META[book.status] || STATUS_META.pending;

  return (
    <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e7eb", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ background: sm.bg, borderBottom: "1px solid #e5e7eb", padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
            <span style={{ fontSize: 12, fontWeight: 700, padding: "2px 7px", borderRadius: 10, background: sm.color, color: "#fff" }}>{sm.label.toUpperCase()}</span>
            <span style={{ fontSize: 12, padding: "2px 7px", borderRadius: 10, background: "#e5e7eb", color: "#374151" }}>{book.book_type}</span>
          </div>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#111827", margin: 0, lineHeight: 1.3 }}>{book.title || "Untitled"}</h2>
          {book.subtitle && <p style={{ fontSize: 14, color: "#374151", margin: "4px 0 0" }}>{book.subtitle}</p>}
        </div>
        <div style={{ display: "flex", gap: 6, flexShrink: 0, marginLeft: 12 }}>
          <button onClick={onEdit} style={{ padding: "5px 12px", borderRadius: 5, border: "1px solid #d1d5db", background: "#fff", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>Edit</button>
          <button onClick={onDelete} style={{ padding: "5px 10px", borderRadius: 5, border: "1px solid #fca5a5", background: "#fef2f2", color: "#ef4444", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>Delete</button>
        </div>
      </div>

      {/* KDP Fields */}
      <div style={{ padding: "16px 18px" }}>
        {book.canva_url && (
          <div style={{ marginBottom: 14, padding: "8px 12px", background: "#eff6ff", borderRadius: 6, border: "1px solid #bfdbfe", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, color: "#1d4ed8" }}>🎨 Canva Cover</span>
            <a href={book.canva_url} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "#1d4ed8", fontWeight: 700 }}>Open in Canva →</a>
          </div>
        )}

        <FieldRow label="TITLE (KDP Field 1)" value={book.title} limit={200} />
        <FieldRow label="SUBTITLE (KDP Field 2)" value={book.subtitle} limit={200} />
        <FieldRow label="AUTHOR (KDP Field 4)" value={book.author} />
        <FieldRow label="DESCRIPTION (KDP Field 8)" value={book.description} multiline limit={4000}
          note="Paste into the KDP Description field. HTML tags like <p> and <b> are supported." />

        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 6 }}>KEYWORDS — 7 fields (KDP Field 9)</div>
          {book.keywords.map((kw, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: "#4b5563", width: 16 }}>{i+1}.</span>
              <div style={{ flex: 1, background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 5, padding: "6px 10px", fontSize: 13, color: kw ? "#1f2937" : "#d1d5db" }}>
                {kw || "—"}
              </div>
              {kw && <CopyBtn text={kw} small />}
              <span style={{ fontSize: 12, color: kw?.length > 48 ? "#ef4444" : "#4b5563" }}>{(kw || "").length}/50</span>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 6 }}>CATEGORIES (KDP Field 10)</div>
          {book.categories.map((cat, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
              <span style={{ fontSize: 12, color: "#4b5563", width: 16 }}>{i+1}.</span>
              <div style={{ flex: 1, background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 5, padding: "6px 10px", fontSize: 13, color: cat ? "#1f2937" : "#d1d5db" }}>
                {cat || "—"}
              </div>
              {cat && <CopyBtn text={cat} small />}
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 14 }}>
          {[["Interior", book.interior], ["Paper", book.paper], ["Cover Finish", book.cover_finish],
            ["Age Range", `${book.age_min}–${book.age_max}`], ["Grade Range", `${book.grade_min}–${book.grade_max}`], ["Price", `$${book.price}`]].map(([l, v]) => (
            <div key={l} style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 6, padding: "8px 10px" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#4b5563", letterSpacing: 0.5, marginBottom: 2 }}>{l.toUpperCase()}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1f2937" }}>{v}</div>
            </div>
          ))}
        </div>

        {book.notes && (
          <div style={{ padding: "8px 12px", background: "#fffbeb", borderRadius: 6, border: "1px solid #fcd34d", fontSize: 13, color: "#92400e", marginBottom: 14 }}>
            <strong>Notes:</strong> {book.notes}
          </div>
        )}

        {/* Status change buttons */}
        <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
          {STATUSES.filter(s => s !== book.status).map(s => (
            <button key={s} onClick={() => onStatusChange(s)} style={{ padding: "5px 10px", borderRadius: 5, border: `1px solid ${STATUS_META[s].color}44`, background: STATUS_META[s].bg, color: STATUS_META[s].color, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
              → {STATUS_META[s].label}
            </button>
          ))}
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setShowChecklist(!showChecklist)} style={{ flex: 1, padding: 9, borderRadius: 6, border: "1px solid #bbf7d0", background: showChecklist ? "#ecfdf5" : "#f0fdf4", color: "#166534", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            {showChecklist ? "Hide" : "📋 Upload"} Checklist
          </button>
          <button onClick={() => setShowOptimizer(!showOptimizer)} style={{ flex: 1, padding: 9, borderRadius: 6, border: "1px solid #bfdbfe", background: showOptimizer ? "#eff6ff" : "#f0f9ff", color: "#1d4ed8", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            {showOptimizer ? "Hide" : "⚡ AI"} Optimizer
          </button>
        </div>

        {showChecklist && <UploadChecklist book={book} onStatusChange={onStatusChange} />}
        {showOptimizer && <OptimizerPanel book={book} onUpdate={onStatusChange} />}
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function UploadAssistant({ imprint }) {
  const imprintId = imprint?.id || "foxfern";
  const [books, setBooks]         = useState([]);
  const [selected, setSelected]   = useState(null);
  const [editing, setEditing]     = useState(null);
  const [editDraft, setEditDraft] = useState(null);
  const [showImport, setShowImport] = useState(false);
  const [search, setSearch]       = useState("");
  const [filterStatus, setFilter] = useState("all");
  const [loading, setLoading]     = useState(true);

  // Reload books when imprint changes (and clear any open selection/edit/filter).
  useEffect(() => {
    setLoading(true);
    setSelected(null);
    setEditing(null);
    setEditDraft(null);
    loadBooks(imprintId).then(b => { setBooks(b); setLoading(false); });
  }, [imprintId]);

  const persist = useCallback(async (updated) => {
    setBooks(updated);
    await saveBooks(imprintId, updated);
  }, [imprintId]);

  const addBook = (book) => {
    const b = { ...book, id: uid() };
    persist([b, ...books]);
    setSelected(b.id);
    setShowImport(false);
  };

  const addBlank = () => {
    const b = { ...EMPTY_BOOK, id: uid() };
    setEditDraft(b);
    setEditing("new");
  };

  const saveEdit = () => {
    if (!editDraft) return;
    const updated = editing === "new"
      ? [editDraft, ...books]
      : books.map(b => b.id === editDraft.id ? editDraft : b);
    persist(updated);
    setSelected(editDraft.id);
    setEditing(null);
    setEditDraft(null);
  };

  const cancelEdit = () => { setEditing(null); setEditDraft(null); };

  const deleteBook = (id) => {
    if (!window.confirm("Delete this book?")) return;
    persist(books.filter(b => b.id !== id));
    if (selected === id) setSelected(null);
  };

  const updateStatus = (id, status) => {
    const updated = books.map(b => b.id === id ? { ...b, status } : b);
    persist(updated);
  };

  const filtered = books.filter(b => {
    const matchSearch = !search || b.title.toLowerCase().includes(search.toLowerCase()) || b.author?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || b.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const counts = STATUSES.reduce((acc, s) => ({ ...acc, [s]: books.filter(b => b.status === s).length }), {});
  const selBook = books.find(b => b.id === selected);

  if (loading) return <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", fontSize: 14, color: "#374151" }}>Loading...</div>;

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <style>{`* { box-sizing: border-box; margin: 0; padding: 0; } ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 3px; }`}</style>

      {showImport && <ImportPanel onImport={addBook} onClose={() => setShowImport(false)} />}

      {/* Header */}
      <div style={{ background: "#1e3a8a", color: "white", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.5, display: "flex", alignItems: "center", gap: 8 }}>
            <span>KDP Upload Assistant</span>
            {imprint && (
              <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 9px", borderRadius: 12, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}>
                {imprint.icon}  {imprint.label}
              </span>
            )}
          </div>
          <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>{books.length} books tracked · {counts.live || 0} live</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setShowImport(true)} style={{ padding: "7px 14px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.1)", color: "white", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            ↑ Import JSON
          </button>
          <button onClick={addBlank} style={{ padding: "7px 14px", borderRadius: 6, border: "none", background: "#f59e0b", color: "#000", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            + New Book
          </button>
        </div>
      </div>

      {/* Status pills */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e5e7eb", padding: "10px 20px", display: "flex", gap: 6, overflowX: "auto" }}>
        <button onClick={() => setFilter("all")} style={{ padding: "4px 12px", borderRadius: 20, border: `1px solid ${filterStatus === "all" ? "#1e3a8a" : "#e5e7eb"}`, background: filterStatus === "all" ? "#1e3a8a" : "#fff", color: filterStatus === "all" ? "#fff" : "#374151", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>
          All ({books.length})
        </button>
        {STATUSES.map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{ padding: "4px 12px", borderRadius: 20, border: `1px solid ${filterStatus === s ? STATUS_META[s].color : "#e5e7eb"}`, background: filterStatus === s ? STATUS_META[s].color : "#fff", color: filterStatus === s ? "#fff" : STATUS_META[s].color, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>
            {STATUS_META[s].label} ({counts[s] || 0})
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", height: "calc(100vh - 112px)" }}>
        {/* Sidebar */}
        <div style={{ background: "#fff", borderRight: "1px solid #e5e7eb", overflowY: "auto" }}>
          <div style={{ padding: "10px 12px", borderBottom: "1px solid #e5e7eb" }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search books..." style={{ width: "100%", padding: "7px 10px", borderRadius: 6, border: "1px solid #d1d5db", fontSize: 13, fontFamily: "inherit" }} />
          </div>
          {filtered.length === 0 ? (
            <div style={{ padding: 24, textAlign: "center", color: "#4b5563", fontSize: 14 }}>
              {books.length === 0 ? (
                <div>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>📚</div>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>No books yet</div>
                  <div>Import a listing.json or add a book manually</div>
                </div>
              ) : "No books match your filters"}
            </div>
          ) : filtered.map(b => {
            const sm = STATUS_META[b.status] || STATUS_META.pending;
            return (
              <div key={b.id} onClick={() => { setSelected(b.id); setEditing(null); }}
                style={{ padding: "12px 14px", borderBottom: "1px solid #f3f4f6", cursor: "pointer", background: selected === b.id ? "#eff6ff" : "transparent", borderLeft: `3px solid ${selected === b.id ? "#2563eb" : "transparent"}`, transition: "all 0.1s" }}>
                <div style={{ display: "flex", gap: 5, marginBottom: 4 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, padding: "1px 5px", borderRadius: 8, background: sm.color, color: "#fff" }}>{b.status.toUpperCase()}</span>
                  <span style={{ fontSize: 12, padding: "1px 5px", borderRadius: 8, background: "#f3f4f6", color: "#374151" }}>{b.book_type}</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", lineHeight: 1.3, marginBottom: 2 }}>{b.title || "Untitled"}</div>
                {b.author && <div style={{ fontSize: 12, color: "#374151" }}>{b.author}</div>}
                <div style={{ fontSize: 12, color: "#4b5563", marginTop: 3 }}>{b.created}</div>
              </div>
            );
          })}
        </div>

        {/* Main content */}
        <div style={{ overflowY: "auto", padding: 20 }}>
          {editing && editDraft ? (
            <BookForm book={editDraft} onChange={setEditDraft} onSave={saveEdit} onCancel={cancelEdit} />
          ) : selBook ? (
            <BookDetail
              book={selBook}
              onEdit={() => { setEditDraft({ ...selBook }); setEditing(selBook.id); }}
              onStatusChange={(statusOrBook) => {
                if (typeof statusOrBook === "string") updateStatus(selBook.id, statusOrBook);
                else { const updated = books.map(b => b.id === selBook.id ? statusOrBook : b); persist(updated); }
              }}
              onDelete={() => deleteBook(selBook.id)}
            />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: "#4b5563", textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#374151", marginBottom: 6 }}>KDP Upload Assistant</div>
              <div style={{ fontSize: 14, maxWidth: 340, lineHeight: 1.6, marginBottom: 20 }}>
                Import a <code>listing.json</code> from your pipeline output, or add a book manually. Each book has one-click copy fields, an upload checklist, and an AI optimizer.
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setShowImport(true)} style={{ padding: "9px 18px", borderRadius: 7, border: "1px solid #d1d5db", background: "#fff", fontSize: 14, cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>↑ Import JSON</button>
                <button onClick={addBlank} style={{ padding: "9px 18px", borderRadius: 7, border: "none", background: "#1e3a8a", color: "#fff", fontSize: 14, cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }}>+ New Book</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

