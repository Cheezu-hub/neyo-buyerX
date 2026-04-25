import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Tracker from './pages/Tracker'
import Readiness from './pages/Readiness'
import { useTracker } from './hooks/useTracker'
import './App.css'

function Toast({ msg, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2800)
    return () => clearTimeout(t)
  }, [])
  return <div className="toast">✓ {msg}</div>
}

function Nav({ trackerCount }) {
  const loc = useLocation()
  return (
    <nav className="nav">
      <NavLink to="/" className="nav-logo">
        <img src="/neyoCircle.webp" alt="Neyo" className="nav-logo-img" onError={e => { e.target.style.display='none' }} />
        Neyo BuyerX
        <span className="nav-badge">AI</span>
      </NavLink>
      <div className="nav-links">
        <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          🔍 Discover
        </NavLink>
        <NavLink to="/tracker" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          📋 Tracker
          {trackerCount > 0 && (
            <span style={{
              marginLeft: 4, padding: '1px 6px', borderRadius: 10,
              background: 'var(--green-dim)', color: 'var(--green)',
              fontSize: 11, fontWeight: 700, border: '1px solid rgba(0,224,148,0.25)'
            }}>{trackerCount}</span>
          )}
        </NavLink>
        <NavLink to="/readiness" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          📈 Readiness
        </NavLink>
      </div>
    </nav>
  )
}

function AppInner() {
  const { leads, addLead } = useTracker()
  const [toast, setToast] = useState(null)

  const handleSaveLead = (buyer, product) => {
    addLead(buyer, product || 'Product')
    setToast(`${buyer.company_name} added to tracker`)
  }

  return (
    <>
      <Nav trackerCount={leads.length} />
      <Routes>
        <Route path="/" element={<Dashboard onSaveLead={handleSaveLead} />} />
        <Route path="/tracker" element={<Tracker />} />
        <Route path="/readiness" element={<Readiness />} />
      </Routes>
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
