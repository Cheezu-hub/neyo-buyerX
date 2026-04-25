export default function ProgressRing({ score, size = 56, stroke = 4, color = '#00e094', trackColor = 'rgba(255,255,255,0.08)', label }) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const filled = ((score || 0) / 100) * circumference
  const gap = circumference - filled

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          {/* Track */}
          <circle
            cx={size / 2} cy={size / 2}
            r={radius}
            fill="none"
            stroke={trackColor}
            strokeWidth={stroke}
          />
          {/* Fill */}
          <circle
            cx={size / 2} cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${filled} ${gap}`}
            style={{ transition: 'stroke-dasharray 0.8s cubic-bezier(0.4,0,0.2,1)' }}
          />
        </svg>
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}>
          <span style={{ fontFamily: 'Syne, sans-serif', fontSize: size * 0.25, fontWeight: 700, color: '#e8edf8', lineHeight: 1 }}>
            {score ?? '—'}
          </span>
          {size > 48 && (
            <span style={{ fontSize: size * 0.14, color: 'rgba(255,255,255,0.35)', lineHeight: 1, marginTop: 1 }}>%</span>
          )}
        </div>
      </div>
      {label && (
        <span style={{ fontSize: 10.5, fontWeight: 600, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {label}
        </span>
      )}
    </div>
  )
}
