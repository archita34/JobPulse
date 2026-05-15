import axios from 'axios'
import * as cheerio from 'cheerio'
import Database from 'better-sqlite3'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const db = new Database(path.join(__dirname, '../server/jobs.db'))

const SKILLS = [
  'Python','SQL','R','Tableau','Power BI','Excel','Pandas','NumPy',
  'Matplotlib','Scikit-learn','TensorFlow','Spark','Airflow','dbt',
  'Snowflake','BigQuery','Redshift','AWS','GCP','Azure','Docker',
  'Git','Jupyter','Looker','Metabase','DAX','Google Analytics'
]

function extractSkills(text) {
  return SKILLS.filter(s => new RegExp(`\\b${s}\\b`, 'i').test(text))
}

// Scrape Remotive (real free API)
async function scrapeRemotive() {
  try {
    const res = await axios.get('https://remotive.com/api/remote-jobs?category=data&limit=50')
    const jobs = res.data.jobs || []
    console.log(`📡 Found ${jobs.length} jobs from Remotive`)

    const insert = db.prepare(`
      INSERT OR IGNORE INTO jobs (title, company, location, city, is_remote, source, posted_at)
      VALUES (?, ?, ?, ?, 1, 'remotive', ?)
    `)
    const insertSkill = db.prepare(`INSERT INTO job_skills (job_id, skill) VALUES (?, ?)`)

    jobs.forEach(job => {
      const result = insert.run(
        job.title, job.company_name,
        'Remote', 'Remote',
        job.publication_date?.split('T')[0] || new Date().toISOString().split('T')[0]
      )
      if (result.lastInsertRowid) {
        const skills = extractSkills(job.description || '')
        skills.forEach(s => insertSkill.run(result.lastInsertRowid, s))
      }
    })
    console.log('✅ Remotive jobs saved')
  } catch (err) {
    console.log('⚠️ Remotive scrape failed:', err.message)
  }
}

await scrapeRemotive()
db.close()
console.log('🏁 Scraping complete')