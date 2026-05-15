import { useState, useEffect } from 'react'
import SkillChart from '../components/SkillChart'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts'

export default function Skills() {
  const [skills, setSkills]   = useState([])
  const [combos, setCombos]   = useState([])

  useEffect(() => {
    fetch('/api/skills').then(r => r.json()).then(setSkills)
    fetch('/api/skill-combos').then(r => r.json()).then(setCombos)
  }, [])

  const radarData = skills.slice(0, 8).map(s => ({
    skill: s.skill, demand: s.count
  }))

  return (
    <div style={{ padding: 32, maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 6 }}>
          Skill <span style={{ color: 'var(--gold2)' }}>Demand</span> Analysis
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: 16 }}>Which skills appear most in data analyst job postings</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginBottom: 24 }}>
        {/* Bar chart */}
        <div className="card">
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Top 15 Skills by Demand</h2>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 20 }}>Number of job listings requiring each skill</p>
          <SkillChart data={skills.slice(0, 15)} />
        </div>

        {/* Radar */}
        <div className="card">
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Top 8 Skills Radar</h2>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 20 }}>Relative demand across top skills</p>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis dataKey="skill" tick={{ fill: 'var(--ivory)', fontSize: 12 }} />
              <Radar name="Demand" dataKey="demand" stroke="var(--crimson2)" fill="var(--crimson)" fillOpacity={0.25} />
              <Tooltip contentStyle={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, fontFamily: 'var(--font)' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Skill combos */}
      <div className="card">
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>🔗 Most Common Skill Combinations</h2>
        <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 20 }}>Skills that most frequently appear together in job listings</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
          {combos.map((c, i) => (
            <div key={i} style={{
              background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10,
              padding: 16, textAlign: 'center', transition: 'border-color 0.2s'
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(212,160,23,0.4)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--gold2)', marginBottom: 6 }}>
                {c.skill1} + {c.skill2}
              </div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 20, fontWeight: 700, color: 'var(--crimson2)' }}>{c.count}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>co-occurrences</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}