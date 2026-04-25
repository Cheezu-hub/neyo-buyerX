import ProgressRing from '../components/ProgressRing'

const REGION_CHECKS = {
  Europe: [
    { label: 'EU-compatible certifications (ISO 22000, organic, GOTS, REACH)', key: 'certs_eu' },
    { label: 'Product documentation & TDS available in English', key: 'docs' },
    { label: 'MOQ aligned to European buyer minimums ($15K+)', key: 'moq' },
    { label: 'LC or Net payment terms offered', key: 'payment' },
    { label: 'Samples process defined', key: 'samples' },
    { label: 'Company profile / brochure ready', key: 'brochure' },
  ],
  'Middle East': [
    { label: 'HALAL certification in place', key: 'halal' },
    { label: 'Arabic-compatible product labeling capability', key: 'labeling' },
    { label: 'Advance TT or LC terms available', key: 'payment' },
    { label: 'WhatsApp / phone outreach capability', key: 'comms' },
    { label: 'Ramadan / seasonal timing awareness', key: 'timing' },
  ],
  'North America': [
    { label: 'US FDA registration active (food/pharma)', key: 'fda' },
    { label: 'USDA / organic certification (if applicable)', key: 'usda' },
    { label: 'Net 30/45 payment terms available', key: 'payment' },
    { label: 'US customs HS code documentation ready', key: 'customs' },
    { label: 'Product liability insurance in place', key: 'insurance' },
  ],
  'Asia Pacific': [
    { label: 'Competitive pricing vs. China alternatives', key: 'pricing' },
    { label: 'Technical spec sheets available', key: 'specs' },
    { label: 'Flexible MOQ for smaller orders', key: 'moq' },
    { label: 'Sample dispatch process ready', key: 'samples' },
  ],
  Africa: [
    { label: 'LC at sight or advance TT terms required', key: 'payment' },
    { label: 'WHO GMP / ISO 9001 documentation', key: 'certs' },
    { label: 'AfCFTA trade route awareness', key: 'routes' },
    { label: 'Flexible on smaller order quantities', key: 'moq' },
  ],
}

const TIPS = {
  Europe: [
    { icon: '📋', title: 'Certifications', score: 78, gaps: ['Get EU Organic or GOTS certified', 'Ensure REACH compliance for chemicals/textiles'] },
    { icon: '📦', title: 'Capacity & Docs', score: 85, gaps: ['Prepare bilingual TDS sheets', 'Define clear MOQ and lead times'] },
    { icon: '💌', title: 'Outreach Readiness', score: 60, gaps: ['Create a polished company brochure', 'Build LinkedIn presence with export credentials'] },
    { icon: '💰', title: 'Payment Terms', score: 72, gaps: ['Offer LC 60-day terms for larger buyers', 'Get bank credit facility to offer Net 30'] },
  ],
  'Middle East': [
    { icon: '☪️', title: 'HALAL Compliance', score: 55, gaps: ['Get HALAL certification from recognized body', 'Prepare Arabic product info sheets'] },
    { icon: '📞', title: 'Communication', score: 88, gaps: ['Ensure WhatsApp responsiveness', 'Assign dedicated relationship manager'] },
    { icon: '📦', title: 'Logistics', score: 74, gaps: ['Understand UAE/Saudi Customs process', 'Identify Dubai freight forwarder partner'] },
    { icon: '🤝', title: 'Trust Building', score: 65, gaps: ['Get existing buyer testimonials', 'Offer first sample free policy'] },
  ],
  'North America': [
    { icon: '🏛️', title: 'Regulatory', score: 62, gaps: ['Complete US FDA facility registration', 'Get USDA organic if applicable'] },
    { icon: '📋', title: 'Documentation', score: 70, gaps: ['Prepare HS code documentation', 'Get Certificate of Analysis (COA) ready'] },
    { icon: '💰', title: 'Financials', score: 78, gaps: ['Consider trade credit insurance', 'Offer Net 30/45 terms to qualified buyers'] },
    { icon: '🌐', title: 'Digital Presence', score: 55, gaps: ['Build professional English website', 'List on Thomas Net or Alibaba verified'] },
  ],
  'Asia Pacific': [
    { icon: '💹', title: 'Pricing', score: 80, gaps: ['Map your price vs. Chinese equivalents', 'Identify your quality premium positioning'] },
    { icon: '📑', title: 'Technical Docs', score: 70, gaps: ['Prepare detailed spec sheets in English', 'Include material test reports'] },
    { icon: '🚢', title: 'Logistics', score: 75, gaps: ['Identify Vietnam/Japan freight partners', 'Clarify DDP vs. FOB terms'] },
    { icon: '💬', title: 'Responsiveness', score: 85, gaps: ['Match Asia timezone for quick replies', 'Use WeChat if targeting China-adjacent buyers'] },
  ],
  Africa: [
    { icon: '🔒', title: 'Payment Safety', score: 65, gaps: ['Always use LC at sight for new African buyers', 'Get export credit insurance'] },
    { icon: '📋', title: 'Certifications', score: 72, gaps: ['Ensure WHO GMP or ISO 9001 is current', 'Understand KEBS for Kenya specifically'] },
    { icon: '🌐', title: 'Market Intel', score: 50, gaps: ['Learn AfCFTA corridor routes', 'Identify in-country distribution partner'] },
    { icon: '📦', title: 'Small Order Flex', score: 68, gaps: ['Offer trial order at reduced MOQ', 'Consider airfreight for first order'] },
  ],
}

function getScoreColor(score) {
  if (score >= 75) return 'var(--green)'
  if (score >= 55) return 'var(--amber)'
  return 'var(--red)'
}

export default function Readiness() {
  const regions = Object.keys(REGION_CHECKS)

  return (
    <div className="readiness-page">
      <h1>Export Readiness Center</h1>
      <p>Understand how prepared you are for each target market — and what to improve before reaching out.</p>

      {regions.map(region => {
        const checks = REGION_CHECKS[region]
        const cards = TIPS[region]

        return (
          <div key={region} style={{ marginBottom: 48 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 20,
              paddingBottom: 12,
              borderBottom: '1px solid var(--border)'
            }}>
              <h2 style={{ fontFamily:'Syne,sans-serif', fontSize:20, fontWeight:700, color:'var(--txt-1)' }}>
                {region}
              </h2>
              <span style={{
                padding:'3px 10px',
                borderRadius:20,
                background:'var(--green-dim)',
                border:'1px solid rgba(0,224,148,0.2)',
                color:'var(--green)',
                fontSize:11,
                fontWeight:600,
                letterSpacing:'0.04em'
              }}>
                {checks.length} readiness checks
              </span>
            </div>

            {/* Checklist quick view */}
            <div style={{
              background:'var(--bg-card)',
              border:'1px solid var(--border)',
              borderRadius:'var(--r-xl)',
              padding:'18px 22px',
              marginBottom:16
            }}>
              <div className="section-label" style={{marginBottom:12}}>Required to compete in this market</div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px' }}>
                {checks.map((c,i) => (
                  <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:9, fontSize:13, color:'var(--txt-2)' }}>
                    <span style={{ color:'var(--amber)', fontSize:12, marginTop:2, flexShrink:0 }}>◦</span>
                    {c.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Score cards */}
            <div className="readiness-cards">
              {cards.map((card, i) => {
                const scoreColor = getScoreColor(card.score)
                return (
                  <div key={i} className="r-card">
                    <div className="r-card-header">
                      <div>
                        <div style={{ fontSize:18, marginBottom:4 }}>{card.icon}</div>
                        <div className="r-card-title">{card.title}</div>
                      </div>
                      <ProgressRing
                        score={card.score}
                        size={56}
                        stroke={4}
                        color={scoreColor}
                      />
                    </div>
                    <div className="r-checklist">
                      {card.gaps.map((gap, j) => (
                        <div key={j} className="r-check-item">
                          <div className={`r-check-icon ${card.score >= 75 ? 'pass' : 'warn'}`}>
                            {card.score >= 75 ? '✓' : '↗'}
                          </div>
                          <span style={{ color:'var(--txt-2)', fontSize:13 }}>{gap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
