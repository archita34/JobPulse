import express from 'express'
import cors from 'cors'
import Database from 'better-sqlite3'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const db  = new Database(path.join(__dirname, 'jobs.db'))

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

// ── Overview stats ──
app.get('/api/stats', (req, res) => {
  const totalJobs   = db.prepare('SELECT COUNT(*) as count FROM jobs').get()
  const avgSalary   = db.prepare('SELECT AVG(salary_mid) as avg FROM jobs WHERE salary_mid > 0').get()
  const remoteJobs  = db.prepare('SELECT COUNT(*) as count FROM jobs WHERE is_remote = 1').get()
  const companies   = db.prepare('SELECT COUNT(DISTINCT company) as count FROM jobs').get()
  const newThisWeek = db.prepare(`SELECT COUNT(*) as count FROM jobs WHERE posted_at >= date('now', '-7 days')`).get()
  const topCity     = db.prepare(`
    SELECT city, COUNT(*) as count FROM jobs
    WHERE city != 'Remote' GROUP BY city ORDER BY count DESC LIMIT 1
  `).get()
  const topRole     = db.prepare(`
    SELECT title, COUNT(*) as count FROM jobs GROUP BY title ORDER BY count DESC LIMIT 1
  `).get()

  res.json({
    totalJobs:   totalJobs.count,
    avgSalary:   Math.round(avgSalary.avg || 0),
    remoteJobs:  remoteJobs.count,
    companies:   companies.count,
    newThisWeek: newThisWeek.count,
    topCity:     topCity?.city || 'N/A',
    topRole:     topRole?.title || 'N/A',
  })
})

// ── Salary by city ──
app.get('/api/salary-by-city', (req, res) => {
  const rows = db.prepare(`
    SELECT city,
      ROUND(AVG(salary_min)) as avg_min,
      ROUND(AVG(salary_max)) as avg_max,
      ROUND(AVG(salary_mid)) as avg_mid,
      COUNT(*) as job_count
    FROM jobs
    WHERE salary_mid > 0 AND city != ''
    GROUP BY city
    ORDER BY avg_mid DESC
    LIMIT 15
  `).all()
  res.json(rows)
})

// ── Salary by role ──
app.get('/api/salary-by-role', (req, res) => {
  const rows = db.prepare(`
    SELECT title,
      ROUND(AVG(salary_min)) as avg_min,
      ROUND(AVG(salary_max)) as avg_max,
      ROUND(AVG(salary_mid)) as avg_mid,
      COUNT(*) as job_count
    FROM jobs
    WHERE salary_mid > 0
    GROUP BY title
    ORDER BY avg_mid DESC
  `).all()
  res.json(rows)
})

// ── Top skills ──
app.get('/api/skills', (req, res) => {
  const rows = db.prepare(`
    SELECT skill, COUNT(*) as count,
      ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM jobs), 1) as pct
    FROM job_skills
    GROUP BY skill
    ORDER BY count DESC
    LIMIT 20
  `).all()
  res.json(rows)
})

// ── Skill combinations ──
app.get('/api/skill-combos', (req, res) => {
  const rows = db.prepare(`
    SELECT a.skill as skill1, b.skill as skill2, COUNT(*) as count
    FROM job_skills a
    JOIN job_skills b ON a.job_id = b.job_id AND a.skill < b.skill
    GROUP BY a.skill, b.skill
    ORDER BY count DESC
    LIMIT 10
  `).all()
  res.json(rows)
})

// ── Hiring velocity (jobs per week) ──
app.get('/api/hiring-velocity', (req, res) => {
  const rows = db.prepare(`
    SELECT
      strftime('%Y-W%W', posted_at) as week,
      COUNT(*) as job_count,
      ROUND(AVG(salary_mid)) as avg_salary
    FROM jobs
    WHERE posted_at IS NOT NULL
    GROUP BY week
    ORDER BY week ASC
    LIMIT 13
  `).all()
  res.json(rows)
})

// ── Jobs by source ──
app.get('/api/by-source', (req, res) => {
  const rows = db.prepare(`
    SELECT source, COUNT(*) as count FROM jobs GROUP BY source ORDER BY count DESC
  `).all()
  res.json(rows)
})

// ── Remote vs onsite ──
app.get('/api/remote-split', (req, res) => {
  const remote  = db.prepare('SELECT COUNT(*) as count FROM jobs WHERE is_remote = 1').get()
  const onsite  = db.prepare('SELECT COUNT(*) as count FROM jobs WHERE is_remote = 0').get()
  res.json([
    { name: 'Remote',  value: remote.count },
    { name: 'On-site', value: onsite.count },
  ])
})

// ── Skill gap analyzer ──
app.get('/api/skill-gap', (req, res) => {
  const { skills, minSalary } = req.query
  const userSkills = skills ? skills.split(',').map(s => s.trim().toLowerCase()) : []
  const salFilter  = parseInt(minSalary) || 0

  // Top skills for high-salary roles
  const topSkills = db.prepare(`
    SELECT js.skill, COUNT(*) as count
    FROM job_skills js
    JOIN jobs j ON js.job_id = j.id
    WHERE j.salary_mid >= ?
    GROUP BY js.skill
    ORDER BY count DESC
    LIMIT 15
  `).all(salFilter)

  const result = topSkills.map(s => ({
    skill:   s.skill,
    count:   s.count,
    have:    userSkills.includes(s.skill.toLowerCase()),
    pct:     Math.round(s.count / topSkills[0].count * 100)
  }))

  const coverage = userSkills.length
    ? Math.round(result.filter(s => s.have).length / result.length * 100)
    : 0

  res.json({ skills: result, coverage })
})

// ── Recent jobs ──
app.get('/api/recent-jobs', (req, res) => {
  const rows = db.prepare(`
    SELECT j.*, GROUP_CONCAT(js.skill, ', ') as skills
    FROM jobs j
    LEFT JOIN job_skills js ON j.id = js.job_id
    GROUP BY j.id
    ORDER BY j.scraped_at DESC
    LIMIT 50
  `).all()
  res.json(rows)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`📊 Job Market server running on port ${PORT}`))