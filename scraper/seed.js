import Database from 'better-sqlite3'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const db = new Database(path.join(__dirname, '../server/jobs.db'))

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS jobs (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    title       TEXT NOT NULL,
    company     TEXT,
    location    TEXT,
    city        TEXT,
    is_remote   INTEGER DEFAULT 0,
    salary_min  INTEGER,
    salary_max  INTEGER,
    salary_mid  INTEGER,
    source      TEXT,
    posted_at   TEXT,
    scraped_at  TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS job_skills (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    job_id  INTEGER,
    skill   TEXT
  );
`)

const companies = [
  'Google','Microsoft','Amazon','Meta','Apple','Netflix','Uber','Airbnb',
  'Spotify','Twitter','LinkedIn','Salesforce','Adobe','Oracle','IBM',
  'Deloitte','McKinsey','JPMorgan','Goldman Sachs','Morgan Stanley',
  'Flipkart','Infosys','TCS','Wipro','Zomato','Swiggy','Paytm','CRED',
  'Razorpay','PhonePe','Meesho','Nykaa','Zepto','Blinkit','Dunzo'
]

const cities = [
  'Bangalore','Mumbai','Delhi','Hyderabad','Pune','Chennai',
  'New York','San Francisco','Seattle','Austin','Chicago','Boston',
  'London','Berlin','Singapore','Toronto','Dubai'
]

const roles = [
  { title: 'Data Analyst',              min: 80000,  max: 140000 },
  { title: 'Senior Data Analyst',       min: 120000, max: 180000 },
  { title: 'Business Intelligence Analyst', min: 90000, max: 150000 },
  { title: 'Data Science Analyst',      min: 100000, max: 160000 },
  { title: 'Marketing Data Analyst',    min: 75000,  max: 130000 },
  { title: 'Product Analyst',           min: 95000,  max: 155000 },
  { title: 'Financial Data Analyst',    min: 85000,  max: 145000 },
  { title: 'Operations Analyst',        min: 70000,  max: 120000 },
  { title: 'Analytics Engineer',        min: 110000, max: 170000 },
  { title: 'Data Reporting Analyst',    min: 65000,  max: 115000 },
]

const skillSets = [
  ['SQL', 'Python', 'Tableau', 'Excel'],
  ['SQL', 'Power BI', 'Excel', 'DAX'],
  ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
  ['SQL', 'Python', 'Looker', 'dbt'],
  ['R', 'SQL', 'ggplot2', 'Shiny'],
  ['SQL', 'Excel', 'Tableau', 'PowerPoint'],
  ['Python', 'SQL', 'Scikit-learn', 'Jupyter'],
  ['SQL', 'Spark', 'Databricks', 'Python'],
  ['SQL', 'Power BI', 'Python', 'Azure'],
  ['SQL', 'Tableau', 'Google Analytics', 'Excel'],
  ['Python', 'dbt', 'Airflow', 'Snowflake'],
  ['SQL', 'Metabase', 'Excel', 'Redash'],
]

const insertJob = db.prepare(`
  INSERT INTO jobs (title, company, location, city, is_remote, salary_min, salary_max, salary_mid, source, posted_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`)

const insertSkill = db.prepare(`
  INSERT INTO job_skills (job_id, skill) VALUES (?, ?)
`)

const insertMany = db.transaction(() => {
  for (let i = 0; i < 500; i++) {
    const role     = roles[Math.floor(Math.random() * roles.length)]
    const company  = companies[Math.floor(Math.random() * companies.length)]
    const city     = cities[Math.floor(Math.random() * cities.length)]
    const isRemote = Math.random() > 0.6 ? 1 : 0
    const salMin   = role.min + Math.floor(Math.random() * 20000)
    const salMax   = role.max + Math.floor(Math.random() * 30000)
    const salMid   = Math.floor((salMin + salMax) / 2)

    // Random date in last 90 days
    const daysAgo  = Math.floor(Math.random() * 90)
    const posted   = new Date(Date.now() - daysAgo * 86400000).toISOString().split('T')[0]

    const result = insertJob.run(
      role.title, company,
      isRemote ? 'Remote' : city, city,
      isRemote, salMin, salMax, salMid,
      ['LinkedIn','Indeed','Glassdoor','Remotive'][Math.floor(Math.random() * 4)],
      posted
    )

    const skills = skillSets[Math.floor(Math.random() * skillSets.length)]
    // Add 1-2 extra random skills
    const extras = ['AWS','GCP','Azure','Docker','Git','Kafka','Redshift','BigQuery','Snowflake','DBT','Airflow','Spark','PowerPoint','Jira','Confluence']
    const extraCount = Math.floor(Math.random() * 3)
    for (let e = 0; e < extraCount; e++) {
      skills.push(extras[Math.floor(Math.random() * extras.length)])
    }

    skills.forEach(skill => insertSkill.run(result.lastInsertRowid, skill))
  }
})

insertMany()
console.log('✅ Seeded 500 jobs into jobs.db')
db.close()