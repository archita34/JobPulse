import { useState } from 'react'

const ALL_SKILLS = [
  'SQL','Python','Tableau','Power BI','Excel','R','Pandas','NumPy',
  'Matplotlib','Scikit-learn','Spark','Airflow','dbt','Snowflake',
  'BigQuery','Redshift','AWS','GCP','Azure','Docker','Git',
  'Jupyter','Looker','Metabase','DAX','Google Analytics'
]

export default function GapAnalyzer() {
  const [selected,  setSelected]  = useState([])
  const [minSalary, setMinSalary] = useState(100000)
  const [result,    setResult]    = useState(null)
  const [loading,   setLoading]   = useState(false)

  function toggleSkill(skill) {
    setSelected(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    )
  }

  async function analyze() {
    setLoading(true)
    try {
      const res = await fetch(`/api/skill-gap?skills=${selected.join(',')}&minSalary=${minSalary}`)
      const data = await res.json()
      setResult(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const have    = result?.skills?.filter(s => s.have)    || []
  const missing = result?.skills?.filter(s => !s.have)   || []

  return (
    <div style={{ padding: 32, maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 6 }}>
          Skill Gap <span style={{ color: 'var(--gold2)' }}>Analyzer</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: 16 }}>
          Select your current skills and see exactly what you're missing for high-salary roles
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Left — config */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Salary filter */}
          <div className="card">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>💰 Target Salary</h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[70000, 90000, 110000, 130000, 150000].map(s => (
                <button key={s} onClick={() => setMinSalary(s)} className={`btn btn-sm ${minSalary === s ? 'btn-gold' : 'btn-secondary'}`}>
                  ${(s/1000).toFixed(0)}k+
                </button>
              ))}
            </div>
          </div>

          {/* Skill picker */}
          <div className="card" style={{ flex: 1 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>🛠️ Your Skills</h3>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 16 }}>
              {selected.length === 0 ? 'Click to select your skills' : `${selected.length} selected`}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {ALL_SKILLS.map(skill => {
                const isSelected = selected.includes(skill)
                return (
                  <button key={skill} onClick={() => toggleSkill(skill)} style={{
                    fontFamily: 'var(--font)', fontSize: 13, fontWeight: 500,
                    padding: '6px 14px', borderRadius: 99, cursor: 'pointer',
                    background: isSelected ? 'rgba(212,160,23,0.15)' : 'var(--surface2)',
                    border: `1px solid ${isSelected ? 'rgba(212,160,23,0.5)' : 'var(--border)'}`,
                    color: isSelected ? 'var(--gold2)' : 'var(--muted)',
                    transition: 'all 0.15s',
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)'
                  }}>
                    {isSelected ? '✓ ' : ''}{skill}
                  </button>
                )
              })}
            </div>

            <button
              onClick={analyze}
              disabled={loading || selected.length === 0}
              className="btn btn-crimson"
              style={{ width: '100%', justifyContent: 'center', marginTop: 24 }}
            >
              {loading
                ? <><div style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> Analyzing...</>
                : '🎯 Analyze my gap'
              }
            </button>
          </div>
        </div>

        {/* Right — results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {result ? (
            <>
              {/* Coverage score */}
              <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, rgba(192,57,43,0.08), rgba(212,160,23,0.05))' }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>
                  Your coverage score
                </div>
                <div style={{ fontSize: 72, fontWeight: 800, fontFamily: 'var(--mono)', color: result.coverage >= 70 ? '#27ae60' : result.coverage >= 40 ? 'var(--gold2)' : 'var(--crimson2)', lineHeight: 1, marginBottom: 8 }}>
                  {result.coverage}%
                </div>
                <div style={{ height: 8, background: 'var(--surface2)', borderRadius: 4, overflow: 'hidden', margin: '0 auto 12px', maxWidth: 300 }}>
                  <div style={{
                    height: '100%', borderRadius: 4, transition: 'width 1s ease',
                    width: `${result.coverage}%`,
                    background: result.coverage >= 70 ? '#27ae60' : result.coverage >= 40 ? 'var(--gold)' : 'var(--crimson)'
                  }} />
                </div>
                <p style={{ fontSize: 14, color: 'var(--muted)' }}>
                  {result.coverage >= 70 ? '🔥 You\'re highly competitive for these roles!' :
                   result.coverage >= 40 ? '📈 Good foundation — a few more skills will unlock a lot!' :
                   '🎯 Big opportunity — focus on the missing skills below'}
                </p>
              </div>

              {/* Skills you have */}
              {have.length > 0 && (
                <div className="card">
                  <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, color: '#27ae60' }}>
                    ✅ Skills you have ({have.length})
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {have.map(s => (
                      <div key={s.skill} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ background: 'rgba(39,174,96,0.12)', border: '1px solid rgba(39,174,96,0.3)', color: '#27ae60', fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 99 }}>
                          ✓ {s.skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Missing skills */}
              {missing.length > 0 && (
                <div className="card">
                  <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, color: 'var(--crimson2)' }}>
                    🎯 Skills to learn ({missing.length})
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {missing.map(s => (
                      <div key={s.skill}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 13 }}>
                          <span style={{ fontWeight: 600 }}>{s.skill}</span>
                          <span style={{ fontFamily: 'var(--mono)', color: 'var(--gold2)', fontSize: 12 }}>{s.count} jobs</span>
                        </div>
                        <div style={{ height: 5, background: 'var(--surface2)', borderRadius: 3, overflow: 'hidden' }}>
                          <div style={{
                            height: '100%', borderRadius: 3, background: 'linear-gradient(90deg, var(--crimson), var(--gold))',
                            width: `${s.pct}%`, transition: 'width 0.6s ease'
                          }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="card" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', gap: 16, minHeight: 400 }}>
              <div style={{ fontSize: 64 }}>🎯</div>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>Ready to analyze</h3>
              <p style={{ color: 'var(--muted)', fontSize: 14, maxWidth: 300, lineHeight: 1.6 }}>
                Select your skills on the left and set your target salary to see your personalized gap report
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}