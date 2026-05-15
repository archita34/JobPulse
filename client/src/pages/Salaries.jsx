import { useState, useEffect } from 'react'
import SalaryChart from '../components/SalaryChart'

export default function Salaries() {
  const [byCity, setByCity]   = useState([])
  const [byRole, setByRole]   = useState([])
  const [view,   setView]     = useState('city')

  useEffect(() => {
    fetch('/api/salary-by-city').then(r => r.json()).then(setByCity)
    fetch('/api/salary-by-role').then(r => r.json()).then(setByRole)
  }, [])

  const data   = view === 'city' ? byCity : byRole
  const xKey   = view === 'city' ? 'city' : 'title'

  return (
    <div style={{ padding: 32, maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 6 }}>
          Salary <span style={{ color: 'var(--crimson2)' }}>Intelligence</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: 16 }}>Compensation ranges across cities and roles</p>
      </div>

      {/* Toggle */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
        <button onClick={() => setView('city')} className={`btn ${view === 'city' ? 'btn-crimson' : 'btn-secondary'}`}>
          🏙️ By City
        </button>
        <button onClick={() => setView('role')} className={`btn ${view === 'role' ? 'btn-crimson' : 'btn-secondary'}`}>
          💼 By Role
        </button>
      </div>

      {/* Main chart */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700 }}>
            {view === 'city' ? '🏙️ Salary by City' : '💼 Salary by Role'}
          </h2>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>Min / Avg / Max annual compensation (USD)</p>
          <div style={{ display: 'flex', gap: 20, marginTop: 12 }}>
            {[
              { color: 'var(--crimson)', label: 'Min salary' },
              { color: 'var(--gold)',    label: 'Avg salary' },
              { color: '#27ae60',        label: 'Max salary' },
            ].map(l => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)' }}>
                <div style={{ width: 12, height: 12, borderRadius: 3, background: l.color }} />
                {l.label}
              </div>
            ))}
          </div>
        </div>
        <SalaryChart data={data} xKey={xKey} />
      </div>

      {/* Table */}
      <div className="card">
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>
          {view === 'city' ? 'City Rankings' : 'Role Rankings'} — Full Table
        </h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['#', view === 'city' ? 'City' : 'Role', 'Min', 'Avg', 'Max', 'Listings'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 12px', fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(192,57,43,0.05)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 12px', fontFamily: 'var(--mono)', color: 'var(--muted)', fontSize: 12 }}>{i + 1}</td>
                  <td style={{ padding: '12px 12px', fontWeight: 600 }}>{row[xKey]}</td>
                  <td style={{ padding: '12px 12px', fontFamily: 'var(--mono)', color: 'var(--crimson2)' }}>${row.avg_min?.toLocaleString()}</td>
                  <td style={{ padding: '12px 12px', fontFamily: 'var(--mono)', color: 'var(--gold2)', fontWeight: 700 }}>${row.avg_mid?.toLocaleString()}</td>
                  <td style={{ padding: '12px 12px', fontFamily: 'var(--mono)', color: '#27ae60' }}>${row.avg_max?.toLocaleString()}</td>
                  <td style={{ padding: '12px 12px', fontFamily: 'var(--mono)', color: 'var(--muted)' }}>{row.job_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}