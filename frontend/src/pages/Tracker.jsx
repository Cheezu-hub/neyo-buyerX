import { useState } from 'react'
import { useTracker, STAGES } from '../hooks/useTracker'
import { Link } from 'react-router-dom'

const STAGE_COLORS = {
  not_contacted: '#4f5a6e',
  contacted:     '#3b82f6',
  replied:       '#8b5cf6',
  negotiating:   '#f59e0b',
  won:           '#00e094',
  lost:          '#ef4444',
}

// Show 3 cols of 2 stages each
const COL_GROUPS = [
  ['not_contacted', 'contacted'],
  ['replied', 'negotiating'],
  ['won', 'lost'],
]

function StageCard({ lead, onAdvance, onRevert, onRemove }) {
  const stageIdx = STAGES.findIndex(s => s.id === lead.stage)
  const canAdvance = stageIdx < STAGES.length - 1
  const canRevert  = stageIdx > 0

  return (
    <div className="tracker-card">
      <div className="tracker-card-company">{lead.company_name}</div>
      <div className="tracker-card-product" style={{ display:'flex', gap:6, alignItems:'center' }}>
        <span>🌍 {lead.country}</span>
        <span>·</span>
        <span>{lead.product}</span>
      </div>
      <div className="tracker-card-meta">
        <span className="tracker-score">Match {lead.match_score}% · Conv {lead.conversion_score}%</span>
        <div className="tracker-stage-controls">
          {canRevert && (
            <button className="stage-btn" onClick={() => onRevert(lead.id)} title="Move back">‹</button>
          )}
          {canAdvance && (
            <button className="stage-btn" onClick={() => onAdvance(lead.id)} title="Move forward"
              style={{ color: 'var(--green)' }}>›</button>
          )}
          <button className="stage-btn" onClick={() => onRemove(lead.id)} title="Remove"
            style={{ color: 'var(--red)' }}>×</button>
        </div>
      </div>
    </div>
  )
}

export default function Tracker() {
  const { leads, setStage, removeLead } = useTracker()

  const advance = (id) => {
    const lead = leads.find(l => l.id === id)
    const idx = STAGES.findIndex(s => s.id === lead.stage)
    if (idx < STAGES.length - 1) setStage(id, STAGES[idx + 1].id)
  }

  const revert = (id) => {
    const lead = leads.find(l => l.id === id)
    const idx = STAGES.findIndex(s => s.id === lead.stage)
    if (idx > 0) setStage(id, STAGES[idx - 1].id)
  }

  const wonCount  = leads.filter(l => l.stage === 'won').length
  const lostCount = leads.filter(l => l.stage === 'lost').length
  const activeCount = leads.filter(l => !['won','lost'].includes(l.stage)).length

  if (leads.length === 0) {
    return (
      <div className="tracker-page">
        <div className="tracker-header">
          <h1>Deal Tracker</h1>
          <p>Track your leads from first contact to closed deal.</p>
        </div>
        <div className="tracker-empty-state">
          <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
          <h2>No leads tracked yet</h2>
          <p>Go to the matching dashboard, find buyers, and click <strong>"+ Track Lead"</strong> to add them here.</p>
          <Link to="/" style={{ textDecoration:'none' }}>
            <button className="btn btn-primary" style={{ marginTop: 16 }}>
              ✦ Find Buyers
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="tracker-page">
      <div className="tracker-header">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:12 }}>
          <div>
            <h1>Deal Tracker</h1>
            <p>Track leads through your sales pipeline.</p>
          </div>
          <div style={{ display:'flex', gap:12 }}>
            {[
              { label:'Active', val: activeCount, color:'var(--blue)' },
              { label:'Won',    val: wonCount,    color:'var(--green)' },
              { label:'Lost',   val: lostCount,   color:'var(--red)' },
            ].map(s => (
              <div key={s.label} style={{
                padding: '10px 18px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--r-lg)',
                textAlign: 'center',
              }}>
                <div style={{ fontFamily:'Syne,sans-serif', fontSize:22, fontWeight:700, color:s.color }}>{s.val}</div>
                <div style={{ fontSize:11, color:'var(--txt-3)', textTransform:'uppercase', letterSpacing:'0.05em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="tracker-board">
        {COL_GROUPS.map((group, gi) => (
          <div key={gi} style={{ display:'flex', flexDirection:'column', gap:16 }}>
            {group.map(stageId => {
              const stage = STAGES.find(s => s.id === stageId)
              const stageLeads = leads.filter(l => l.stage === stageId)
              return (
                <div key={stageId} className="tracker-col">
                  <div className="tracker-col-header">
                    <div className="tracker-col-title">
                      <div className="tracker-col-dot" style={{ background: STAGE_COLORS[stageId] }} />
                      {stage.label}
                    </div>
                    <div className="tracker-col-count">{stageLeads.length}</div>
                  </div>
                  <div className="tracker-col-body">
                    {stageLeads.length === 0 ? (
                      <div className="tracker-empty">No leads</div>
                    ) : stageLeads.map(lead => (
                      <StageCard
                        key={lead.id}
                        lead={lead}
                        onAdvance={advance}
                        onRevert={revert}
                        onRemove={removeLead}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
