import { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || ''

const TABS = [
  { id: 'cold',    label: '📧 Cold Email',     subjectKey: 'subject_cold',    bodyKey: 'cold_email' },
  { id: 'followup',label: '🔁 Follow-up',       subjectKey: 'subject_followup', bodyKey: 'follow_up_email' },
  { id: 'final',   label: '🚀 Final Reminder', subjectKey: 'subject_final',   bodyKey: 'final_reminder' },
]

export default function OutreachModal({ buyer, exporterProfile, onClose }) {
  const [loading, setLoading] = useState(false)
  const [emails, setEmails] = useState(null)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('cold')
  const [copied, setCopied] = useState(false)

  const generate = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_URL}/outreach`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exporter_name: exporterProfile?.company_name || 'Our Company',
          product_name: exporterProfile?.product_name || 'Products',
          buyer_company: buyer.company_name,
          buyer_country: buyer.country,
          why_now: buyer.why_now,
          buyer_certifications: buyer.certifications_required || [],
          match_score: buyer.match_score
        })
      })
      if (!res.ok) throw new Error('Failed to generate outreach')
      setEmails(await res.json())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const currentTab = TABS.find(t => t.id === activeTab)
  const currentBody = emails?.[currentTab?.bodyKey] || ''
  const currentSubject = emails?.[currentTab?.subjectKey] || ''

  const copy = () => {
    navigator.clipboard.writeText(
      `Subject: ${currentSubject}\n\n${currentBody}`
    )
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        <div className="modal-header">
          <div>
            <h2>AI Outreach Generator</h2>
            <div style={{ fontSize: 12.5, color: 'var(--txt-2)', marginTop: 2 }}>
              Culturally-adapted 3-email sequence
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {/* Buyer info chip */}
          <div className="modal-buyer-info">
            <span style={{ fontSize: 22 }}>
              {{'Germany':'🇩🇪','France':'🇫🇷','UAE':'🇦🇪','Japan':'🇯🇵',
                'United States':'🇺🇸','Netherlands':'🇳🇱','Italy':'🇮🇹',
                'United Kingdom':'🇬🇧','Canada':'🇨🇦','Saudi Arabia':'🇸🇦',
                'Australia':'🇦🇺','Vietnam':'🇻🇳','Kenya':'🇰🇪'
               }[buyer.country] || '🌍'}
            </span>
            <div>
              <div className="modal-buyer-name">{buyer.company_name}</div>
              <div className="modal-buyer-country">{buyer.country} · Match: {buyer.match_score}% · Conversion: {buyer.conversion_score}%</div>
            </div>
          </div>

          {/* Pre-generate state */}
          {!emails && !loading && (
            <div className="generate-cta">
              <div style={{ fontSize: 40, marginBottom: 16 }}>✉</div>
              <p>
                AI will draft a personalized 3-email sequence — cold email, follow-up, and final reminder —
                adapted to <strong>{buyer.country}</strong>'s business culture.
              </p>
              <button className="btn btn-primary" onClick={generate}>
                ✨ Generate Email Sequence
              </button>
            </div>
          )}

          {loading && (
            <div className="loading-overlay" style={{ padding: '40px 20px' }}>
              <div className="loading-pulse">✉</div>
              <div className="loading-messages">
                <div className="loading-msg-primary">Drafting personalized outreach...</div>
                <div className="loading-msg-sub">Adapting tone for {buyer.country}</div>
              </div>
              <div className="loading-dots">
                <span /><span /><span />
              </div>
            </div>
          )}

          {error && <div className="error-banner">{error}</div>}

          {emails && (
            <>
              {/* Tabs */}
              <div className="email-tabs">
                {TABS.map(t => (
                  <button
                    key={t.id}
                    className={`email-tab ${activeTab === t.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Email card */}
              <div className="email-card">
                <div className="email-subject">
                  <div className="email-subject-label">Subject Line</div>
                  <div className="email-subject-text">{currentSubject}</div>
                </div>
                <pre className="email-body">{currentBody}</pre>
              </div>

              {/* Tone note */}
              {emails.tone_note && (
                <div className="tone-note">
                  <strong>Tone:</strong> {emails.tone_note}
                </div>
              )}

              {/* CTA note */}
              {emails.cta && (
                <div style={{ marginTop: 10, padding: '10px 12px', background:'var(--green-dim)', border:'1px solid rgba(0,224,148,0.2)', borderRadius:'var(--r-sm)', fontSize:13, color:'var(--green)' }}>
                  <strong>CTA:</strong> {emails.cta}
                </div>
              )}

              <div className="modal-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => setEmails(null)}>
                  ↺ Regenerate
                </button>
                <button className="btn btn-secondary btn-sm" onClick={copy}>
                  {copied ? '✓ Copied!' : '⎘ Copy Email'}
                </button>
                <button className="btn btn-primary btn-sm" onClick={onClose}>
                  Done
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
