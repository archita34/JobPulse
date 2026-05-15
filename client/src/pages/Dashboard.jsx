import { useState, useEffect } from 'react'
import StatCard    from '../components/StatCard'
import HiringChart from '../components/HiringChart'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function Dashboard() {
  const [stats,    setStats]    = useState(null)
  const [velocity, setVelocity] = useState([])
  const [remote,   setRemote]   = useState([])
  const [sources,  setSources]  = useState([])
  const [jobs,     setJobs]     = useState([])

  useEffect(() => {
    fetch('/api/stats').then(r => r.json()).then(setStats)
    fetch('/api/hiring-velocity').then(r => r.json()).then(setVelocity)
    fetch('/api/remote-split').then(r => r.json()).then(setRemote)
    fetch('/api/by-source').then(r => r.json()).then(setSources)
    fetch('/api/recent-jobs').then(r => r.json()).then(setJobs)
  }, [])

  const PIE_COLORS = ['#c0392b', '#d4a017', '#e74c3c', '#f0b429']

  return (
    <div style={{ padding: 32, maxWidth: 1400, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 6 }}>
          Job Market <span style={{ color: 'var(--crimson2)' }}>Intelligence</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: 16 }}>
          Real-time insights from {stats?.totalJobs?.toLocaleString() || '...'} data analyst job postings
        </p>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        <StatCard icon="📋" label="Total listings"   value={stats?.totalJobs?.toLocaleString() || '—'}    color="var(--crimson2)" delay={0}   />
        <StatCard icon="💰" label="Avg salary"        value={stats ? `$${Math.round(stats.avgSalary/1000)}k` : '—'} color="var(--gold2)" delay={0.05} />
        <StatCard icon="🏠" label="Remote roles"      value={stats?.remoteJobs?.toLocaleString() || '—'}   color="#27ae60"         delay={0.1}  />
        <StatCard icon="🏢" label="Companies hiring"  value={stats?.companies?.toLocaleString() || '—'}    color="var(--gold2)"    delay={0.15} />
        <StatCard icon="⚡" label="New this week"     value={stats?.newThisWeek?.toLocaleString() || '—'}  color="var(--crimson2)" delay={0.2}  />
        <StatCard icon="🏙️" label="Top city"          value={stats?.topCity || '—'}                        color="var(--gold2)"    delay={0.25} />
        <StatCard icon="🎯" label="Most in-demand"    value={stats?.topRole?.split(' ').slice(0,2).join(' ') || '—'} color="var(--crimson2)" delay={0.3} />
        <StatCard icon="📡" label="Data sources"      value="4 sites"                                      color="var(--gold2)"    delay={0.35} />
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 24 }}>
        {/* Hiring velocity */}
        <div className="card">
          <div style={{ marginBottom: 20 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700 }}>📈 Hiring Velocity</h2>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>New listings per week over the last 13 weeks</p>
          </div>
          <HiringChart data={velocity} />
        </div>

        {/* Remote split */}
        <div className="card">
          <div style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700 }}>🏠 Remote vs On-site</h2>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>Work arrangement split</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={remote} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`} labelLine={false}>
                {remote.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, fontFamily: 'var(--font)' }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 8 }}>
            {remote.map((r, i) => (
              <div key={r.name} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: PIE_COLORS[i] }} />
                <span style={{ color: 'var(--muted)' }}>{r.name}</span>
                <span style={{ fontFamily: 'var(--mono)', fontWeight: 600 }}>{r.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* By source + recent jobs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 20 }}>
        {/* By source */}
        <div className="card">
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>📡 Jobs by Source</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {sources.map((s, i) => (
              <div key={s.source}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                  <span style={{ textTransform: 'capitalize', fontWeight: 500 }}>{s.source}</span>
                  <span style={{ fontFamily: 'var(--mono)', color: 'var(--gold2)' }}>{s.count}</span>
                </div>
                <div style={{ height: 6, background: 'var(--surface2)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 3,
                    background: i % 2 === 0 ? 'var(--crimson)' : 'var(--gold)',
                    width: `${(s.count / sources[0]?.count) * 100}%`,
                    transition: 'width 0.8s ease'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent jobs */}
        <div className="card">
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>🔴 Live Feed</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1, maxHeight: 320, overflowY: 'auto' }}>
            {jobs.slice(0, 15).map((job, i) => (
              <div key={job.id} style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '10px 12px',
                background: i % 2 === 0 ? 'var(--surface2)' : 'transparent', borderRadius: 8,
                transition: 'background 0.15s', cursor: 'default'
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(192,57,43,0.08)'}
                onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'var(--surface2)' : 'transparent'}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{job.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{job.company} · {job.city}</div>
                </div>
                {job.salary_mid > 0 && (
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--gold2)', flexShrink: 0 }}>
                    ${Math.round(job.salary_mid/1000)}k
                  </div>
                )}
                <span className={`badge ${job.is_remote ? 'badge-green' : 'badge-muted'}`} style={{ flexShrink: 0 }}>
                  {job.is_remote ? 'Remote' : 'On-site'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}