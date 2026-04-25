import { useState } from 'react'
import ProgressRing from './ProgressRing'
import OutreachModal from './OutreachModal'

const FLAGS = {
  'Germany':'🇩🇪','France':'🇫🇷','UAE':'🇦🇪','Japan':'🇯🇵',
  'United Kingdom':'🇬🇧','Netherlands':'🇳🇱','Italy':'🇮🇹',
  'United States':'🇺🇸','Canada':'🇨🇦','Saudi Arabia':'🇸🇦',
  'Vietnam':'🇻🇳','Kenya':'🇰🇪','Australia':'🇦🇺',
}
const RANK = { 1: 'gold', 2: 'silver', 3: 'bronze' }

function initials(name = '') {
  return name.split(' ').slice(0, 2).map(w => w[0] || '').join('').toUpperCase() || 'BX'
}

export default function BuyerCard({ buyer, rank, exporterProfile, onSaveLead }) {
  const [showOutreach, setShowOutreach] = useState(false)
  const [saved, setSaved] = useState(false)

  const flag = FLAGS[buyer.country] || '🌍'
  const rankClass = RANK[rank] || ''
  const hasRank = rank <= 3

  const handleSave = () => {
    onSaveLead?.(buyer)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className={`buyer-card ${hasRank ? `rank-${rank}` : ''}`}
      style={{ animationDelay: `${(rank - 1) * 0.08}s` }}>
      {/* ── HEADER ── */}
      <div className="card-header">
        <div className="card-company">
          <div className="company-avatar">{initials(buyer.company_name)}</div>
          <div className="company-info">
            <h3>{buyer.company_name}</h3>
            <div className="company-meta">
              <span className="flag">{flag}</span>
              <span>{buyer.country}</span>
              <span>·</span>
              <span>{buyer.region}</span>
              <span>·</span>
              <span>{buyer.payment_terms}</span>
              {buyer.trust_score && (
                <>
                  <span>·</span>
                  <span style={{ color: 'var(--green)', fontWeight: 600 }}>
                    Trust {buyer.trust_score}%
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="dual-scores">
          <div style={{ position: 'relative' }}>
            {hasRank && (
              <div className={`rank-pill ${rankClass}`} style={{ position:'absolute',top:-4,right:-4,zIndex:1 }}>
                {rank === 1 ? '★' : `#${rank}`}
              </div>
            )}
            <ProgressRing score={buyer.match_score} size={62} stroke={5} color="var(--green)" label="Match" />
          </div>
          <ProgressRing
            score={buyer.conversion_score}
            size={62} stroke={5}
            color="var(--purple)"
            label="Conversion"
          />
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="card-body">
        <div>
          <div className="section-label">Seeking Products</div>
          <div className="tag-row">
            {buyer.products_seeking?.slice(0, 5).map(p => (
              <span key={p} className="tag tag-product">{p}</span>
            ))}
          </div>
        </div>

        <div className="meta-grid">
          <div className="meta-item"><span className="meta-icon">💰</span><span>{buyer.typical_order_size}</span></div>
          <div className="meta-item"><span className="meta-icon">📄</span><span>{buyer.payment_terms}</span></div>
        </div>

        <div>
          <div className="section-label">Certifications Required</div>
          <div className="tag-row">
            {buyer.certifications_required?.map(c => (
              <span key={c} className="tag tag-cert">{c}</span>
            ))}
          </div>
        </div>

        <div>
          <div className="section-label">Intent Signals</div>
          <div className="tag-row">
            {buyer.intent_signals?.slice(0, 3).map(s => (
              <span key={s} className="tag tag-intent">{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── INTELLIGENCE ── */}
      <div className="card-intelligence">
        {buyer.why_now && (
          <div className="intel-block">
            <div className="section-label">⚡ Why This Buyer Now</div>
            <div className="why-now-text">{buyer.why_now}</div>
          </div>
        )}

        {buyer.risk_alerts?.length > 0 && (
          <div className="intel-block">
            <div className="section-label">⚠ Risk Analysis</div>
            <div className="risk-list">
              {buyer.risk_alerts.map((a, i) => (
                <div key={i} className={`risk-item ${a.type.toLowerCase()}`}>
                  <span className={`risk-badge-pill ${a.type.toLowerCase()}`}>{a.type}</span>
                  <span className="risk-msg">{a.message}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── MATCH REASONS ── */}
      <div className="card-reasons">
        <div className="section-label">Why This Buyer Matches You</div>
        <ul className="reasons-list">
          {buyer.match_reasons?.map((r, i) => (
            <li key={i} className="reason-item">
              <span className="reason-check">✓</span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ── FOLLOW UP PLAN ── */}
      {buyer.follow_up_plan && (
        <div style={{ padding: '14px 22px', borderTop: '1px solid var(--border)' }}>
          <div className="section-label">📅 Follow-up Plan</div>
          <div className="followup-timeline">
            {[
              { key:'day_1', label:'Day 1', cls:'day1' },
              { key:'day_5', label:'Day 5', cls:'day5' },
              { key:'day_10', label:'Day 10', cls:'day10' },
            ].map(d => (
              <div key={d.key} className="followup-step">
                <div className={`followup-day ${d.cls}`}>{d.label}</div>
                <div className="followup-content">
                  <div className="followup-action">{buyer.follow_up_plan[d.key]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── FOOTER ── */}
      <div className="card-footer">
        <div className="footer-rec">
          <div className="footer-rec-label">🎯 Recommended First Step</div>
          <div className="footer-rec-text">{buyer.recommended_action}</div>
        </div>
        <div className="footer-actions">
          <button className="btn btn-primary" onClick={() => setShowOutreach(true)}>
            ✉ Generate Outreach
          </button>
          <button
            className={`btn ${saved ? 'btn-secondary' : 'btn-ghost'}`}
            onClick={handleSave}
          >
            {saved ? '✓ Saved' : '+ Track Lead'}
          </button>
        </div>
      </div>

      {showOutreach && (
        <OutreachModal
          buyer={buyer}
          exporterProfile={exporterProfile}
          onClose={() => setShowOutreach(false)}
        />
      )}
    </div>
  )
}
