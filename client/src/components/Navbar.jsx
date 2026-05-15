import { NavLink } from 'react-router-dom'

const links = [
  { to: '/',         label: '⚡ Overview'  },
  { to: '/skills',   label: '🔥 Skills'    },
  { to: '/salaries', label: '💰 Salaries'  },
  { to: '/gap',      label: '🎯 Gap Analyzer' },
]

export default function Navbar() {
  return (
    <header style={{
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      padding: '0 32px',
      height: 56,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexShrink: 0,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(192,57,43,0.08) 0%, transparent 40%)', pointerEvents: 'none' }} />

      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'linear-gradient(135deg, var(--crimson), var(--crimson2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16
        }}>📊</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 16, letterSpacing: '-0.3px', lineHeight: 1 }}>JobPulse</div>
          <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Market Intelligence</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ display: 'flex', gap: 4 }}>
        {links.map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === '/'} style={({ isActive }) => ({
            fontFamily: 'var(--font)', fontSize: 13, fontWeight: 500,
            padding: '6px 14px', borderRadius: 7, textDecoration: 'none',
            background: isActive ? 'rgba(192,57,43,0.12)' : 'transparent',
            border: isActive ? '1px solid rgba(192,57,43,0.25)' : '1px solid transparent',
            color: isActive ? 'var(--crimson2)' : 'var(--muted)',
            transition: 'all 0.15s'
          })}>
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Live badge */}
      <div style={{
        fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.1em',
        background: 'rgba(212,160,23,0.1)', color: 'var(--gold2)',
        border: '1px solid rgba(212,160,23,0.25)', padding: '4px 12px', borderRadius: 99,
        display: 'flex', alignItems: 'center', gap: 6
      }}>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--gold2)', animation: 'shimmer 2s infinite' }} />
        LIVE DATA
      </div>
    </header>
  )
}