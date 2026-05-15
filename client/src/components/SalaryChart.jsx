import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 16px', fontFamily: 'var(--font)' }}>
      <p style={{ fontWeight: 700, marginBottom: 8, fontSize: 14 }}>{label}</p>
      <p style={{ fontSize: 13, color: 'var(--crimson2)' }}>Min: ${payload[0]?.value?.toLocaleString()}</p>
      <p style={{ fontSize: 13, color: 'var(--gold2)' }}>Avg: ${payload[1]?.value?.toLocaleString()}</p>
      <p style={{ fontSize: 13, color: '#27ae60' }}>Max: ${payload[2]?.value?.toLocaleString()}</p>
    </div>
  )
}

export default function SalaryChart({ data, xKey = 'city' }) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
        <XAxis dataKey={xKey} tick={{ fill: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font)' }} angle={-35} textAnchor="end" interval={0} />
        <YAxis tick={{ fill: 'var(--muted)', fontSize: 11 }} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="avg_min" name="Min"  fill="var(--crimson)"  radius={[4,4,0,0]} />
        <Bar dataKey="avg_mid" name="Avg"  fill="var(--gold)"     radius={[4,4,0,0]} />
        <Bar dataKey="avg_max" name="Max"  fill="#27ae60"          radius={[4,4,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}