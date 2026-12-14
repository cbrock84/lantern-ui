import { useState, useMemo, useEffect } from "react";

// ── Amazon KDP Printing Cost Formula (2024) ───────────────────────────────────
// Paperback fixed cost + per-page cost, varies by ink type and marketplace
const PRINTING = {
  bw_white:  { fixed: 0.85, perPage: 0.012 },  // B&W, white paper
  bw_cream:  { fixed: 0.85, perPage: 0.012 },  // B&W, cream paper (same cost)
  color_white:{ fixed: 0.85, perPage: 0.07  },  // Color, white paper
};

const MARKETPLACES = [
  { id: "us",  label: "Amazon US (.com)",  currency: "$",  royaltyRate: 0.60, minPrice: 0.99  },
  { id: "uk",  label: "Amazon UK (.co.uk)", currency: "£", royaltyRate: 0.60, minPrice: 0.99  },
  { id: "de",  label: "Amazon DE (.de)",    currency: "€", royaltyRate: 0.60, minPrice: 0.99  },
];

const TRIM_SIZES = [
  { id: "5x8",    label: '5" × 8"',        desc: "Digest — novels, journals" },
  { id: "5.5x8.5",label: '5.5" × 8.5"',   desc: "Trade paperback — popular for workbooks" },
  { id: "6x9",    label: '6" × 9"',        desc: "Standard trade — most popular" },
  { id: "7x10",   label: '7" × 10"',       desc: "Large format — textbooks, activity books" },
  { id: "8.5x11", label: '8.5" × 11"',     desc: "Letter — KDP workbooks, puzzle books" },
];

const BOOK_TYPES = [
  { id: "workbook",    label: "Workbook / Educational" },
  { id: "puzzle",      label: "Puzzle Book" },
  { id: "activity",    label: "Activity / Coloring Book" },
  { id: "journal",     label: "Journal / Planner" },
  { id: "novel",       label: "Novel / Fiction" },
];

function calcPrintCost(pages, interior) {
  const key = interior === "Color" ? "color_white" : "bw_white";
  const { fixed, perPage } = PRINTING[key];
  return fixed + pages * perPage;
}

function calcRoyalty(price, printCost, mkt) {
  const royalty = price * mkt.royaltyRate - printCost;
  return Math.max(0, royalty);
}

function calcMinPrice(printCost, mkt) {
  // KDP minimum: must earn at least $0 royalty
  return Math.ceil((printCost / mkt.royaltyRate) * 100) / 100;
}

// ── Chart bar ─────────────────────────────────────────────────────────────────
function Bar({ label, value, max, color, prefix = "$" }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3, fontSize: 13 }}>
        <span style={{ color: "#374151" }}>{label}</span>
        <span style={{ fontWeight: 700, color }}>{prefix}{value.toFixed(2)}</span>
      </div>
      <div style={{ background: "#f3f4f6", borderRadius: 4, height: 8 }}>
        <div style={{ background: color, height: "100%", borderRadius: 4, width: `${pct}%`, transition: "width 0.4s" }} />
      </div>
    </div>
  );
}

// ── Scenario card ─────────────────────────────────────────────────────────────
function ScenarioCard({ label, price, royalty, margin, printCost, currency, highlight }) {
  return (
    <div style={{ border: `2px solid ${highlight ? "#1e3a8a" : "#e5e7eb"}`, borderRadius: 8, padding: 14, background: highlight ? "#eff6ff" : "#fff", position: "relative" }}>
      {highlight && <div style={{ position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)", background: "#1e3a8a", color: "white", fontSize: 12, fontWeight: 700, padding: "2px 8px", borderRadius: 10, letterSpacing: 1 }}>RECOMMENDED</div>}
      <div style={{ fontSize: 12, color: "#374151", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 900, color: "#1e3a8a", letterSpacing: -1 }}>{currency}{price.toFixed(2)}</div>
      <div style={{ marginTop: 8, fontSize: 13 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
          <span style={{ color: "#374151" }}>Royalty per sale</span>
          <span style={{ fontWeight: 700, color: "#10b981" }}>{currency}{royalty.toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
          <span style={{ color: "#374151" }}>Print cost</span>
          <span style={{ color: "#374151" }}>{currency}{printCost.toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#374151" }}>Margin</span>
          <span style={{ fontWeight: 700, color: margin >= 40 ? "#10b981" : margin >= 25 ? "#f59e0b" : "#ef4444" }}>{margin.toFixed(0)}%</span>
        </div>
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
const DEFAULT_PRICING = { pages: 96, interior: "Black & White", trim: "8.5x11", bookType: "workbook", mktId: "us", price: 9.99 };

function loadPricing(imprintId) {
  try {
    const raw = localStorage.getItem(`kdp-pricing:${imprintId}`);
    return raw ? { ...DEFAULT_PRICING, ...JSON.parse(raw) } : DEFAULT_PRICING;
  } catch { return DEFAULT_PRICING; }
}
function savePricing(imprintId, data) {
  try { localStorage.setItem(`kdp-pricing:${imprintId}`, JSON.stringify(data)); } catch {}
}

export default function KDPPricingOptimizer({ imprint }) {
  const imprintId = imprint?.id || "foxfern";
  const initial = loadPricing(imprintId);
  const [pages,    setPages]    = useState(initial.pages);
  const [interior, setInterior] = useState(initial.interior);
  const [trim,     setTrim]     = useState(initial.trim);
  const [bookType, setBookType] = useState(initial.bookType);
  const [mktId,    setMktId]    = useState(initial.mktId);
  const [price,    setPrice]    = useState(initial.price);
  const [priceInput, setPriceInput] = useState(initial.price.toFixed(2));

  // Reload settings when imprint changes.
  useEffect(() => {
    const s = loadPricing(imprintId);
    setPages(s.pages); setInterior(s.interior); setTrim(s.trim);
    setBookType(s.bookType); setMktId(s.mktId); setPrice(s.price);
    setPriceInput(s.price.toFixed(2));
  }, [imprintId]);

  // Persist settings whenever they change.
  useEffect(() => {
    savePricing(imprintId, { pages, interior, trim, bookType, mktId, price });
  }, [imprintId, pages, interior, trim, bookType, mktId, price]);

  const mkt = MARKETPLACES.find(m => m.id === mktId);
  const c   = mkt.currency;

  const printCost = useMemo(() => calcPrintCost(pages, interior), [pages, interior]);
  const royalty   = useMemo(() => calcRoyalty(price, printCost, mkt), [price, printCost, mkt]);
  const margin    = price > 0 ? (royalty / price) * 100 : 0;
  const minPrice  = calcMinPrice(printCost, mkt);
  const breakeven = Math.ceil(minPrice * 100) / 100;

  // Scenario grid
  const scenarios = useMemo(() => {
    const base = printCost;
    const mk   = mkt;
    const makeScenario = (label, targetMargin, highlight) => {
      const p = Math.ceil((base / (mk.royaltyRate * (1 - targetMargin / 100))) * 100) / 100;
      const r = calcRoyalty(p, base, mk);
      return { label, price: p, royalty: r, margin: (r / p) * 100, highlight };
    };
    return [
      makeScenario("Budget / Competitive", 20, false),
      makeScenario("Standard (35% margin)", 35, true),
      makeScenario("Premium (50% margin)", 50, false),
      makeScenario("High-Value (60% margin)", 60, false),
    ];
  }, [printCost, mkt]);

  // Sales projections
  const projections = [5, 10, 25, 50, 100].map(sales => ({
    sales, monthly: (royalty * sales).toFixed(2),
    annual: (royalty * sales * 12).toFixed(2),
  }));

  const handlePriceChange = (val) => {
    setPriceInput(val);
    const n = parseFloat(val);
    if (!isNaN(n) && n > 0) setPrice(n);
  };

  const marginColor = margin >= 40 ? "#10b981" : margin >= 25 ? "#f59e0b" : "#ef4444";
  const marginLabel = margin >= 40 ? "Excellent" : margin >= 25 ? "Good" : margin > 0 ? "Low" : "Below cost";

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <style>{`* { box-sizing: border-box; margin: 0; padding: 0; } input[type=range] { width: 100%; accent-color: #1e3a8a; }`}</style>

      {/* Header */}
      <div style={{ background: "#1e3a8a", padding: "16px 24px" }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: "white", letterSpacing: -0.5, display: "flex", alignItems: "center", gap: 10 }}>
          <span>KDP Pricing Optimizer</span>
          {imprint && (
            <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 9px", borderRadius: 12, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}>
              {imprint.icon}  {imprint.label}
            </span>
          )}
        </div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>Amazon printing cost calculator + royalty optimizer for paperback books — settings saved per imprint</div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "24px 20px", display: "grid", gridTemplateColumns: "340px 1fr", gap: 20 }}>

        {/* Left — Inputs */}
        <div>
          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e7eb", padding: 20, marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 16, paddingBottom: 10, borderBottom: "1px solid #f3f4f6" }}>📖 Book Specifications</div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 5 }}>BOOK TYPE</label>
              <select value={bookType} onChange={e => setBookType(e.target.value)} style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #d1d5db", fontSize: 13, background: "#fff", fontFamily: "inherit" }}>
                {BOOK_TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 5 }}>TRIM SIZE</label>
              <select value={trim} onChange={e => setTrim(e.target.value)} style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #d1d5db", fontSize: 13, background: "#fff", fontFamily: "inherit" }}>
                {TRIM_SIZES.map(t => <option key={t.id} value={t.id}>{t.label} — {t.desc}</option>)}
              </select>
            </div>

            <div style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: "#374151" }}>PAGE COUNT</label>
                <span style={{ fontSize: 14, fontWeight: 800, color: "#1e3a8a" }}>{pages} pages</span>
              </div>
              <input type="range" min={24} max={800} step={2} value={pages} onChange={e => setPages(Number(e.target.value))} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#4b5563", marginTop: 2 }}>
                <span>24</span><span>400</span><span>800</span>
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 8 }}>INTERIOR</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                {["Black & White", "Color"].map(opt => (
                  <div key={opt} onClick={() => setInterior(opt)}
                    style={{ padding: "8px 10px", borderRadius: 6, border: `2px solid ${interior === opt ? "#1e3a8a" : "#e5e7eb"}`, background: interior === opt ? "#eff6ff" : "#fff", cursor: "pointer", fontSize: 13, textAlign: "center", fontWeight: interior === opt ? 700 : 400, color: interior === opt ? "#1e3a8a" : "#374151", transition: "all 0.15s" }}>
                    {opt}
                  </div>
                ))}
              </div>
              {interior === "Color" && (
                <div style={{ marginTop: 6, padding: "6px 10px", background: "#fffbeb", borderRadius: 5, fontSize: 12, color: "#92400e" }}>
                  ⚠️ Color interiors cost ~5× more to print — typically requires higher prices.
                </div>
              )}
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 5 }}>MARKETPLACE</label>
              <div style={{ display: "flex", gap: 6 }}>
                {MARKETPLACES.map(m => (
                  <div key={m.id} onClick={() => setMktId(m.id)}
                    style={{ flex: 1, padding: "7px", borderRadius: 6, border: `2px solid ${mktId === m.id ? "#1e3a8a" : "#e5e7eb"}`, background: mktId === m.id ? "#eff6ff" : "#fff", cursor: "pointer", fontSize: 12, textAlign: "center", fontWeight: mktId === m.id ? 700 : 400, color: mktId === m.id ? "#1e3a8a" : "#374151", transition: "all 0.15s" }}>
                    {m.currency} {m.id.toUpperCase()}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Print cost breakdown */}
          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e7eb", padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 12, paddingBottom: 10, borderBottom: "1px solid #f3f4f6" }}>🖨️ Amazon Print Cost Breakdown</div>
            <Bar label="Fixed cost" value={interior === "Color" ? 0.85 : 0.85} max={printCost} color="#94a3b8" />
            <Bar label={`Per-page cost (${pages} × ${interior === "Color" ? "$0.07" : "$0.012"})`} value={pages * (interior === "Color" ? 0.07 : 0.012)} max={printCost} color="#64748b" />
            <div style={{ borderTop: "2px solid #1e3a8a", paddingTop: 10, marginTop: 6, display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 14, fontWeight: 700 }}>Total print cost</span>
              <span style={{ fontSize: 16, fontWeight: 900, color: "#1e3a8a" }}>{c}{printCost.toFixed(2)}</span>
            </div>
            <div style={{ fontSize: 12, color: "#4b5563", marginTop: 6 }}>
              Minimum list price to earn any royalty: <strong>{c}{breakeven.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        {/* Right — Results */}
        <div>
          {/* Your price analyzer */}
          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e7eb", padding: 20, marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 16, paddingBottom: 10, borderBottom: "1px solid #f3f4f6" }}>💰 Your Price Analysis</div>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 5 }}>LIST PRICE ({c})</label>
                <input type="number" value={priceInput} onChange={e => handlePriceChange(e.target.value)} min={0} step={0.01}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: 6, border: `2px solid ${price < breakeven ? "#ef4444" : "#1e3a8a"}`, fontSize: 18, fontWeight: 800, color: "#1e3a8a", fontFamily: "inherit", textAlign: "center" }} />
              </div>
              <div style={{ flex: 2, paddingTop: 22 }}>
                <input type="range" min={Math.max(0.99, Math.floor(breakeven * 100) / 100)} max={29.99} step={0.25} value={Math.min(29.99, Math.max(breakeven, price))}
                  onChange={e => { const v = parseFloat(e.target.value); setPrice(v); setPriceInput(v.toFixed(2)); }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#4b5563", marginTop: 2 }}>
                  <span>{c}{Math.max(0.99, Math.ceil(breakeven * 100) / 100).toFixed(2)} min</span>
                  <span>{c}29.99</span>
                </div>
              </div>
            </div>

            {price < breakeven ? (
              <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: 8, padding: 12, marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#991b1b" }}>⚠️ Price below print cost</div>
                <div style={{ fontSize: 12, color: "#7f1d1d", marginTop: 3 }}>Amazon requires a minimum price of {c}{breakeven.toFixed(2)} for this book to earn royalties.</div>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 12 }}>
                {[
                  ["Print Cost", c + printCost.toFixed(2), "#64748b"],
                  ["Royalty /sale", c + royalty.toFixed(2), "#10b981"],
                  ["Margin", margin.toFixed(0) + "%", marginColor],
                ].map(([l, v, color]) => (
                  <div key={l} style={{ background: "#f8fafc", borderRadius: 8, padding: 12, textAlign: "center" }}>
                    <div style={{ fontSize: 12, color: "#4b5563", marginBottom: 4 }}>{l}</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color }}>{v}</div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ padding: "8px 12px", background: margin >= 40 ? "#ecfdf5" : margin >= 25 ? "#fffbeb" : "#fef2f2", borderRadius: 6, fontSize: 13, color: marginColor, fontWeight: 600, textAlign: "center" }}>
              {margin >= 40 ? "✅" : margin >= 25 ? "⚠️" : "❌"} Margin is {marginLabel}
              {margin > 0 && margin < 40 && " — consider raising your price"}
            </div>
          </div>

          {/* Recommended scenarios */}
          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e7eb", padding: 20, marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 16, paddingBottom: 10, borderBottom: "1px solid #f3f4f6" }}>📊 Pricing Scenarios</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {scenarios.map(s => (
                <div key={s.label} onClick={() => { setPrice(s.price); setPriceInput(s.price.toFixed(2)); }} style={{ cursor: "pointer" }}>
                  <ScenarioCard {...s} printCost={printCost} currency={c} />
                </div>
              ))}
            </div>
            <div style={{ fontSize: 12, color: "#4b5563", marginTop: 8, textAlign: "center" }}>Click any scenario to apply that price</div>
          </div>

          {/* Sales projections */}
          {royalty > 0 && (
            <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e7eb", padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 14, paddingBottom: 10, borderBottom: "1px solid #f3f4f6" }}>📈 Revenue Projections at {c}{price.toFixed(2)}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8 }}>
                {projections.map(p => (
                  <div key={p.sales} style={{ background: "#f8fafc", borderRadius: 8, padding: "12px 8px", textAlign: "center" }}>
                    <div style={{ fontSize: 12, color: "#4b5563", marginBottom: 6 }}>{p.sales} sales/mo</div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: "#1e3a8a" }}>{c}{p.monthly}</div>
                    <div style={{ fontSize: 12, color: "#4b5563", marginTop: 3 }}>{c}{p.annual}/yr</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 12, padding: "10px 14px", background: "#eff6ff", borderRadius: 6, fontSize: 12, color: "#1e40af" }}>
                💡 At 25 sales/month across 100 books live, you'd earn ~{c}{(royalty * 25 * 100).toFixed(0)}/month
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

