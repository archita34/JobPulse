import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'

export default function HiringChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
        <defs>
          <linearGradient id="crimsonGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="var(--crimson)"  stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--crimson)"  stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
        <XAxis dataKey="week" tick={{ fill: 'var(--muted)', fontSize: 10 }} angle={-25} textAnchor="end" />
        <YAxis tick={{ fill: 'var(--muted)', fontSize: 11 }} />
        <Tooltip
          contentStyle={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10, fontFamily: 'var(--font)' }}
          labelStyle={{ color: 'var(--ivory)', fontWeight: 700 }}
        />
        <Area type="monotone" dataKey="job_count" stroke="var(--crimson2)" strokeWidth={2} fill="url(#crimsonGrad)" dot={{ fill: 'var(--crimson2)', r: 4 }} />
      </AreaChart>
    </ResponsiveContainer>
  )
}