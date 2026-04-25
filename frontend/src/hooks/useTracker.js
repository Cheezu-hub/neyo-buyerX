import { useState, useEffect } from 'react'

const STORAGE_KEY = 'neyo_tracker_v2'

export const STAGES = [
  { id: 'not_contacted', label: 'Not Contacted', dot: '#4f5a6e' },
  { id: 'contacted',     label: 'Contacted',     dot: '#3b82f6' },
  { id: 'replied',       label: 'Replied',        dot: '#8b5cf6' },
  { id: 'negotiating',   label: 'Negotiating',    dot: '#f59e0b' },
  { id: 'won',           label: 'Won ✓',          dot: '#00e094' },
  { id: 'lost',          label: 'Lost',           dot: '#ef4444' },
]

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

function save(leads) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads))
}

export function useTracker() {
  const [leads, setLeads] = useState(load)

  useEffect(() => { save(leads) }, [leads])

  const addLead = (buyer, exporterProduct) => {
    setLeads(prev => {
      if (prev.find(l => l.id === buyer.buyer_id)) return prev
      return [...prev, {
        id: buyer.buyer_id,
        company_name: buyer.company_name,
        country: buyer.country,
        product: exporterProduct,
        match_score: buyer.match_score,
        conversion_score: buyer.conversion_score,
        stage: 'not_contacted',
        added_at: new Date().toISOString(),
        notes: ''
      }]
    })
  }

  const setStage = (id, stage) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, stage } : l))
  }

  const removeLead = (id) => {
    setLeads(prev => prev.filter(l => l.id !== id))
  }

  const updateNotes = (id, notes) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, notes } : l))
  }

  return { leads, addLead, setStage, removeLead, updateNotes }
}
