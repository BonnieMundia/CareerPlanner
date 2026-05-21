import { hashString, stripHtml } from '../utils/helpers.js'
import { SKILL_KEYWORDS } from '../utils/constants.js'

function extractSkills(text) {
  const lower = text.toLowerCase()
  const found = []
  for (const [skill, keywords] of Object.entries(SKILL_KEYWORDS)) {
    if (keywords.some(kw => lower.includes(kw.toLowerCase()))) {
      found.push(skill)
    }
  }
  return found
}

function parseDate(raw) {
  if (!raw) return new Date().toISOString()
  const d = new Date(raw)
  return isNaN(d) ? new Date().toISOString() : d.toISOString()
}

function normalizeType(raw) {
  if (!raw) return 'remote'
  const l = raw.toLowerCase()
  if (l.includes('hybrid')) return 'hybrid'
  if (l.includes('on-site') || l.includes('onsite') || l.includes('in-office') || l.includes('on site')) return 'onsite'
  return 'remote'
}

function makeId(title, company, source) {
  return source + '_' + hashString(`${title}|${company}`)
}

export function normalizeRemotive(jobs) {
  return jobs.map(j => {
    const desc = stripHtml(j.description || '')
    return {
      id:          makeId(j.title, j.company_name, 'remotive'),
      title:       j.title || '',
      company:     j.company_name || '',
      location:    j.candidate_required_location || 'Remote',
      type:        normalizeType(j.job_type),
      description: desc,
      skills:      extractSkills(desc + ' ' + (j.tags || []).join(' ')),
      salary:      j.salary || null,
      url:         j.url || '#',
      source:      'remotive',
      postedDate:  parseDate(j.publication_date),
      fetchedAt:   new Date().toISOString(),
      tags:        j.tags || []
    }
  })
}

export function normalizeArbeitnow(jobs) {
  return jobs.map(j => {
    const desc = stripHtml(j.description || '')
    return {
      id:          makeId(j.title, j.company_name, 'arbeitnow'),
      title:       j.title || '',
      company:     j.company_name || '',
      location:    j.location || 'Remote',
      type:        j.remote ? 'remote' : normalizeType(j.location),
      description: desc,
      skills:      extractSkills(desc + ' ' + (j.tags || []).join(' ')),
      salary:      null,
      url:         j.url || '#',
      source:      'arbeitnow',
      postedDate:  parseDate(j.created_at ? j.created_at * 1000 : null),
      fetchedAt:   new Date().toISOString(),
      tags:        j.tags || []
    }
  })
}

export function normalizeJobicy(jobs) {
  return jobs.map(j => {
    const desc = stripHtml(j.jobDescription || j.description || '')
    return {
      id:          makeId(j.jobTitle, j.companyName, 'jobicy'),
      title:       j.jobTitle || '',
      company:     j.companyName || '',
      location:    j.jobGeo || 'Remote',
      type:        'remote',
      description: desc,
      skills:      extractSkills(desc + ' ' + (j.jobIndustry || []).join(' ')),
      salary:      j.annualSalaryMin ? `$${j.annualSalaryMin}–$${j.annualSalaryMax}` : null,
      url:         j.url || '#',
      source:      'jobicy',
      postedDate:  parseDate(j.pubDate),
      fetchedAt:   new Date().toISOString(),
      tags:        j.jobIndustry || []
    }
  })
}

export function normalizeHimalayas(jobs) {
  return jobs.map(j => {
    const desc = stripHtml(j.description || j.applicationInstructions || '')
    return {
      id:          makeId(j.title, j.company?.name || '', 'himalayas'),
      title:       j.title || '',
      company:     j.company?.name || j.companyName || '',
      location:    j.locationRestrictions?.join(', ') || 'Remote',
      type:        'remote',
      description: desc,
      skills:      extractSkills(desc),
      salary:      j.minSalary ? `$${j.minSalary}–$${j.maxSalary}` : null,
      url:         j.applyUrl || j.applicationLink || '#',
      source:      'himalayas',
      postedDate:  parseDate(j.publishedAt || j.createdAt),
      fetchedAt:   new Date().toISOString(),
      tags:        []
    }
  })
}

export function deduplicateJobs(jobs) {
  const seen = new Map()
  return jobs.filter(job => {
    const key = hashString(`${job.title.toLowerCase()}|${job.company.toLowerCase()}`)
    if (seen.has(key)) return false
    seen.set(key, true)
    return true
  })
}
