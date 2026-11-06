import { useState } from 'react'
import { NavLink, Route, Routes, Navigate } from 'react-router-dom'
import KdpDashboard from './views/KdpDashboard.jsx'
import BulkListingGenerator from './views/BulkListingGenerator.jsx'
import PricingOptimizer from './views/PricingOptimizer.jsx'
import UploadAssistant from './views/UploadAssistant.jsx'
import Help from './views/Help.jsx'
import './App.css'

// Imprint metadata. `icon` is an emoji placeholder for now — when real brand
// assets land, swap `icon` for an imported SVG/PNG and tweak the badge component.
export const IMPRINTS = [
  { id: 'foxfern',     label: 'Fox & Fern Books', icon: '🦊', color: '#059669', tint: '#ecfdf5' },
  { id: 'hollyhare',   label: 'Holly & Hare',     icon: '🐇', color: '#db2777', tint: '#fdf2f8' },
  { id: 'rocketraven', label: 'Rocket & Raven',   icon: '🚀', color: '#4f46e5', tint: '#eef2ff' },
]

const NAV = [
  { to: '/',          label: 'Dashboard',        icon: '📊' },
  { to: '/listings',  label: 'Bulk Listings',    icon: '📝' },
  { to: '/pricing',   label: 'Pricing',          icon: '💰' },
  { to: '/upload',    label: 'Upload Assistant', icon: '🚀' },
  { to: '/help',      label: 'Help',             icon: '❔' },
]

const LAST_IMPRINT_KEY = 'kdp-last-imprint'

export default function App() {
  const [imprint, setImprint] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(LAST_IMPRINT_KEY) : null
    return IMPRINTS.find(i => i.id === saved)?.id || IMPRINTS[0].id
  })
  const currentImprint = IMPRINTS.find(i => i.id === imprint) || IMPRINTS[0]

  const handleImprintChange = (id) => {
    setImprint(id)
    try { localStorage.setItem(LAST_IMPRINT_KEY, id) } catch {}
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo">K</div>
          <div>
            <div className="sidebar-title">KDP Admin</div>
            <div className="sidebar-subtitle">Publishing Console</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {NAV.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                'nav-item' + (isActive ? ' nav-item-active' : '')
              }
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="user-avatar">CB</div>
            <div className="user-meta">
              <div className="user-name">Chris Brock</div>
              <div className="user-email">chris.brock@drummond.com</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="content">
        <header className="topbar">
          <div className="topbar-title">
            <span
              className="imprint-badge"
              style={{ background: currentImprint.tint, color: currentImprint.color, borderColor: currentImprint.color + '44' }}
              title={currentImprint.label}
              aria-label={currentImprint.label}
            >
              <span className="imprint-badge-icon">{currentImprint.icon}</span>
            </span>
            <span className="topbar-main">KDP Admin</span>
            <span className="topbar-sep">·</span>
            <span className="topbar-sub" style={{ color: currentImprint.color, fontWeight: 600 }}>
              {currentImprint.label}
            </span>
          </div>
          <div className="topbar-actions">
            <label className="imprint-label" htmlFor="imprint-select">Imprint</label>
            <select
              id="imprint-select"
              className="imprint-select"
              value={imprint}
              onChange={e => handleImprintChange(e.target.value)}
              style={{ borderColor: currentImprint.color + '66' }}
            >
              {IMPRINTS.map(i => (
                <option key={i.id} value={i.id}>{i.icon}  {i.label}</option>
              ))}
            </select>
          </div>
        </header>

        <div className="view-container">
          <Routes>
            <Route path="/" element={<KdpDashboard imprint={currentImprint} />} />
            <Route path="/listings" element={<BulkListingGenerator imprint={currentImprint} />} />
            <Route path="/pricing" element={<PricingOptimizer imprint={currentImprint} />} />
            <Route path="/upload" element={<UploadAssistant imprint={currentImprint} />} />
            <Route path="/help" element={<Help imprint={currentImprint} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

