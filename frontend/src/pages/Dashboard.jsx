import { useState } from 'react'
import ExporterForm from '../components/ExporterForm'
import BuyerCard from '../components/BuyerCard'

const API_URL = import.meta.env.VITE_API_URL || ''

const LOADING_MSGS = [
  ['Analyzing buyer demand...', 'Scanning 20 global buyers'],
  ['Scoring product-market fit...', 'Matching your certifications'],
  ['Predicting conversion rates...', 'Calculating risk factors'],
  ['Generating intelligence...', 'Almost ready'],
]

export default function Dashboard({ onSaveLead }) {
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searched, setSearched] = useState(false)
  const [profile, setProfile] = useState(null)
  const [msgIdx, setMsgIdx] = useState(0)
  const [readiness, setReadiness] = useState(null)
  const [gaps, setGaps] = useState([])

  const handleMatch = async (formData) => {
    setLoading(true)
    setError(null)
    setSearched(true)
    setProfile(formData)
    setMsgIdx(0)

    const timer = setInterval(() => setMsgIdx(i => Math.min(i + 1, LOADING_MSGS.length - 1)), 1800)

    try {
      const res = await fetch(`${API_URL}/match`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      if (!res.ok) throw new Error(`Server error: ${res.status}`)
      const data = await res.json()
      setMatches(data.matches || [])
      setReadiness(data.readiness_score)
      setGaps(data.readiness_gaps || [])
    } catch (e) {
      setError(e.message || 'Something went wrong. Make sure the backend is running.')
    } finally {
      clearInterval(timer)
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="hero">
        <div className="hero-tag">✦ AI Export Lead Engine</div>
        <h1>Find Your <span>Perfect</span> Buyer</h1>
        <p>
          Enter your export profile and let AI match you with the most conversion-ready
          international buyers — with risk alerts, outreach emails, and deal tracking.
        </p>
      </div>

      <main className="main">
        <div className="layout">
          <ExporterForm onSubmit={handleMatch} loading={loading} searched={searched} />

          <div className="results-panel">
            {/* ── Readiness Strip ── */}
            {readiness !== null && !loading && (
              <div className="readiness-strip">
                <div className="readiness-label">Exporter Readiness</div>
                <div className="readiness-bar-wrap">
                  <div className="readiness-bar-fill" style={{ width: `${readiness}%` }} />
                </div>
                <div className="readiness-score-val">{readiness}%</div>
                {gaps.length > 0 && (
                  <div className="readiness-gaps">
                    {gaps.map((g, i) => <span key={i} className="readiness-gap-tag">↗ {g}</span>)}
                  </div>
                )}
              </div>
            )}

            {/* ── Loading ── */}
            {loading && (
              <div className="loading-overlay">
                <div className="loading-pulse">🔍</div>
                <div className="loading-messages">
                  <div className="loading-msg-primary">{LOADING_MSGS[msgIdx][0]}</div>
                  <div className="loading-msg-sub">{LOADING_MSGS[msgIdx][1]}</div>
                </div>
                <div className="loading-dots"><span /><span /><span /></div>
              </div>
            )}

            {/* ── Error ── */}
            {error && !loading && (
              <div className="error-banner">⚠ {error}</div>
            )}

            {/* ── Results ── */}
            {!loading && matches.length > 0 && (
              <>
                <div className="results-header">
                  <div className="results-title">Top Matched Buyers</div>
                  <div className="results-meta">{matches.length} of 20 evaluated · Ranked by AI</div>
                </div>
                {matches.map((b, i) => (
                  <BuyerCard
                    key={b.buyer_id || i}
                    buyer={b}
                    rank={i + 1}
                    exporterProfile={profile}
                    onSaveLead={onSaveLead}
                  />
                ))}
              </>
            )}

            {/* ── Premium Empty State ── */}
            {!loading && !error && !searched && (
              <div className="premium-empty-state">
                <div className="pes-header">
                  <div className="pes-badge">Live System Ready</div>
                  <h2>AI-Powered Buyer Matching</h2>
                  <p>Complete your profile to instantly access highly qualified global buyers.</p>
                </div>
                
                <div className="pes-features">
                  <div className="pes-feature">
                    <div className="pes-feature-icon">🎯</div>
                    <div className="pes-feature-text">AI Ranking</div>
                  </div>
                  <div className="pes-feature">
                    <div className="pes-feature-icon">⚡</div>
                    <div className="pes-feature-text">Conversion Score</div>
                  </div>
                  <div className="pes-feature">
                    <div className="pes-feature-icon">🛡️</div>
                    <div className="pes-feature-text">Risk Alerts</div>
                  </div>
                  <div className="pes-feature">
                    <div className="pes-feature-icon">✉️</div>
                    <div className="pes-feature-text">Outreach Ready</div>
                  </div>
                </div>

                <div className="pes-visuals">
                  <svg className="pes-map" viewBox="0 0 400 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M40 80 Q 140 10 240 60 T 360 40" stroke="var(--primary)" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="4 4" className="path-anim"/>
                    <circle cx="40" cy="80" r="4" fill="var(--primary)" />
                    <circle cx="240" cy="60" r="6" fill="var(--green)" className="pulse-dot" />
                    <circle cx="360" cy="40" r="4" fill="var(--primary)" />
                    <circle cx="160" cy="90" r="5" fill="var(--primary)" />
                    <path d="M160 90 Q 200 70 240 60" stroke="var(--primary)" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="4 4" />
                  </svg>

                  <div className="pes-mock-dashboard">
                    <div className="mock-card">
                      <div className="mock-card-header">
                        <div className="mock-avatar" />
                        <div className="mock-info">
                          <div className="mock-line title" />
                          <div className="mock-line sub" />
                        </div>
                      </div>
                      <div className="mock-scores">
                        <div className="mock-ring-wrap">
                          <svg viewBox="0 0 36 36" className="circular-chart primary">
                            <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path className="circle" strokeDasharray="85, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                          </svg>
                          <span className="mock-score-val">85</span>
                        </div>
                        <div className="mock-ring-wrap">
                          <svg viewBox="0 0 36 36" className="circular-chart success">
                            <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path className="circle" strokeDasharray="92, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                          </svg>
                          <span className="mock-score-val" style={{color: 'var(--green)'}}>92</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mock-card faded">
                      <div className="mock-card-header">
                        <div className="mock-avatar" />
                        <div className="mock-info">
                          <div className="mock-line title" />
                          <div className="mock-line sub" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!loading && searched && matches.length === 0 && !error && (
              <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <div className="empty-title">No matches found</div>
                <div className="empty-sub">Try broadening your target regions or certifications.</div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
