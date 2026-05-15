import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const COLORS = [
  '#c0392b','#d4a017','#e74c3c','#f0b429','#a93226',
  '#b7950b','#cb4335','#d4ac0d','#922b21','#9a7d0a',
]

export default function SkillChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={360}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 60, left: 10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
        <XAxis type="number" tick={{ fill: 'var(--muted)', fontSize: 11 }} />
        <YAxis dataKey="skill" type="category" width={110} tick={{ fill: 'var(--ivory)', fontSize: 13, fontFamily: 'var(--font)' }} />
        <Tooltip
          contentStyle={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10, fontFamily: 'var(--font)' }}
          formatter={(val, name, props) => [`${val} jobs (${props.payload.pct}%)`, 'Demand']}
          labelStyle={{ color: 'var(--ivory)', fontWeight: 700 }}
        />
        <Bar dataKey="count" radius={[0,4,4,0]}>
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}