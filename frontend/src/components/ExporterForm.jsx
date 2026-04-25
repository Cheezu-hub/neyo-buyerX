import { useState, useEffect } from 'react'

const CATEGORIES = [
  'Agriculture / Food',
  'Textiles / Garments',
  'Handicrafts / Leather goods',
  'Engineering / Auto parts',
  'Pharma / Chemicals'
]

const REGIONS = ['Europe', 'Middle East', 'North America', 'Asia Pacific', 'Africa']

const CERTS = [
  'ISO 9001', 'ISO 22000', 'organic', 'HALAL', 'GMP certified',
  'OEKO-TEX', 'GOTS', 'US FDA approved', 'REACH compliant',
  'IATF 16949', 'WHO GMP', 'EU Organic', 'fair trade', 'none'
]

export default function ExporterForm({ onSubmit, loading, searched }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    company_name: '',
    company_size: '',
    product_name: '',
    category: '',
    export_volume: '',
    certifications: [],
    target_regions: []
  })

  // Optional: automatically move to step 1 if re-searching
  useEffect(() => {
    if (!searched) setStep(1)
  }, [searched])

  const toggle = (key, value) =>
    setForm(p => ({
      ...p,
      [key]: p[key].includes(value) ? p[key].filter(v => v !== value) : [...p[key], value]
    }))

  const isStep1Valid = form.company_name.trim() !== '' && form.company_size !== ''
  const isStep2Valid = form.product_name.trim() !== '' && form.category !== '' && form.export_volume !== ''
  const isStep3Valid = form.target_regions.length > 0 // Let's require at least one region

  const nextStep = () => {
    if (step === 1 && isStep1Valid) setStep(2)
    if (step === 2 && isStep2Valid) setStep(3)
  }
  const prevStep = () => setStep(s => Math.max(s - 1, 1))

  // If already searched and on mobile, we can collapse the form
  // Let's use a class to hide the full-screen behavior if searched
  const containerClass = `form-panel wizard-panel ${searched ? 'is-searched' : ''}`

  return (
    <div className={containerClass}>
      <div className="wizard-header">
        <div className="wizard-header-top">
          {step > 1 ? (
            <button className="wizard-back" onClick={prevStep}>←</button>
          ) : (
            <div className="wizard-spacer" />
          )}
          <div className="wizard-title">
            {step === 1 && "Company Info"}
            {step === 2 && "Product Info"}
            {step === 3 && "Market Goals"}
          </div>
          <div className="wizard-spacer" />
        </div>
        
        <div className="wizard-progress">
          {[1, 2, 3].map(s => (
            <div key={s} className={`progress-dot ${step >= s ? 'active' : ''}`} />
          ))}
        </div>
      </div>

      <div className="wizard-body">
        {step === 1 && (
          <div className="wizard-step fade-in">
            <div className="form-group">
              <label className="form-label">Company Name</label>
              <input
                className="form-input"
                placeholder="e.g. Sharma Agro Exports"
                value={form.company_name}
                onChange={e => setForm(p => ({ ...p, company_name: e.target.value }))}
                autoFocus
              />
            </div>
            <div className="form-group">
              <label className="form-label">Company Size</label>
              <select className="form-select" value={form.company_size} onChange={e => setForm(p => ({ ...p, company_size: e.target.value }))}>
                <option value="">Select size</option>
                <option value="small">Small (1–20 employees)</option>
                <option value="medium">Medium (21–200 employees)</option>
                <option value="large">Large (200+ employees)</option>
              </select>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="wizard-step fade-in">
            <div className="form-group">
              <label className="form-label">Product Name</label>
              <input
                className="form-input"
                placeholder="e.g. Basmati Rice, Auto Filters"
                value={form.product_name}
                onChange={e => setForm(p => ({ ...p, product_name: e.target.value }))}
                autoFocus
              />
            </div>
            <div className="form-group">
              <label className="form-label">Product Category</label>
              <select className="form-select" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Export Volume Capacity</label>
              <select className="form-select" value={form.export_volume} onChange={e => setForm(p => ({ ...p, export_volume: e.target.value }))}>
                <option value="">Select volume</option>
                <option value="small">Small — under $10,000/order</option>
                <option value="medium">Medium — $10,000–$80,000/order</option>
                <option value="large">Large — $80,000+/order</option>
              </select>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="wizard-step fade-in">
            <div className="form-group">
              <label className="form-label">Target Regions</label>
              <div className="checkbox-group">
                {REGIONS.map(r => (
                  <label key={r} className={`checkbox-item chip ${form.target_regions.includes(r) ? 'checked' : ''}`}>
                    <input type="checkbox" checked={form.target_regions.includes(r)} onChange={() => toggle('target_regions', r)} />
                    {r}
                  </label>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Optional Certifications</label>
              <div className="cert-tags">
                {CERTS.map(c => (
                  <span
                    key={c}
                    className={`cert-tag ${form.certifications.includes(c) ? 'selected' : ''}`}
                    onClick={() => toggle('certifications', c)}
                  >{c}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="wizard-footer">
        {step < 3 ? (
          <button 
            className="match-btn" 
            onClick={nextStep} 
            disabled={(step === 1 && !isStep1Valid) || (step === 2 && !isStep2Valid)}
          >
            Next Step
          </button>
        ) : (
          <button 
            className="match-btn" 
            onClick={() => isStep3Valid && onSubmit(form)} 
            disabled={loading || !isStep3Valid}
          >
            {loading ? (
              <><div className="spinner" /> Matching...</>
            ) : (
              <>Find Buyers →</>
            )}
          </button>
        )}
      </div>
      
      {searched && (
        <div className="wizard-edit-mode">
          <button className="btn btn-ghost btn-sm" onClick={() => setStep(1)} disabled={loading}>
            Edit Profile
          </button>
        </div>
      )}
    </div>
  )
}
