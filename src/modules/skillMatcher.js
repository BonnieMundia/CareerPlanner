import { SKILL_KEYWORDS, TITLE_KEYWORDS, EXPERIENCE_KEYWORDS } from '../utils/constants.js'
import { fuzzyMatch } from '../utils/helpers.js'

function titleScore(jobTitle, preferredTitles) {
  const jt = jobTitle.toLowerCase()
  let best = 0
  for (const pref of preferredTitles) {
    const match = fuzzyMatch(jt, pref.toLowerCase())
    if (match > best) best = match
    // Also check TITLE_KEYWORDS
    const kwList = TITLE_KEYWORDS[pref] || []
    for (const kw of kwList) {
      if (jt.includes(kw.toLowerCase())) { best = Math.max(best, 0.9); break }
    }
  }
  return Math.round(best * 30)
}

function skillScore(job, userSkills) {
  if (!userSkills.length) return 0
  const searchText = (job.title + ' ' + job.description + ' ' + (job.tags || []).join(' ')).toLowerCase()
  let matched = 0
  for (const skill of userSkills) {
    const keywords = SKILL_KEYWORDS[skill] || [skill.toLowerCase()]
    if (keywords.some(kw => searchText.includes(kw.toLowerCase()))) {
      matched++
    }
  }
  return Math.round((matched / userSkills.length) * 40)
}

function locationScore(job, locationPrefs) {
  if (!locationPrefs.length) return 15
  const loc = (job.location + ' ' + job.type).toLowerCase()
  if (locationPrefs.includes('Worldwide')) return 15
  if (locationPrefs.includes('Remote') && (job.type === 'remote' || loc.includes('remote'))) return 15
  if (locationPrefs.includes('Kenya') && (loc.includes('kenya') || loc.includes('nairobi') || loc.includes('mombasa'))) return 15
  if (locationPrefs.includes('Remote') && job.type === 'remote') return 12
  return 3
}

function experienceScore(job, userLevel) {
  const text = (job.title + ' ' + job.description).toLowerCase()
  if (userLevel === 'junior' || userLevel === 'junior_mid') {
    if (EXPERIENCE_KEYWORDS.junior.some(kw => text.includes(kw))) return 10
    if (EXPERIENCE_KEYWORDS.mid.some(kw => text.includes(kw))) return userLevel === 'junior_mid' ? 8 : 5
    if (EXPERIENCE_KEYWORDS.senior.some(kw => text.includes(kw))) return 2
    return 6  // unspecified = OK for junior/mid
  }
  if (userLevel === 'mid') {
    if (EXPERIENCE_KEYWORDS.mid.some(kw => text.includes(kw))) return 10
    if (EXPERIENCE_KEYWORDS.junior.some(kw => text.includes(kw))) return 6
    if (EXPERIENCE_KEYWORDS.senior.some(kw => text.includes(kw))) return 4
    return 7
  }
  return 6
}

function recencyScore(postedDate) {
  const days = (Date.now() - new Date(postedDate)) / 86400000
  if (days <= 1)  return 5
  if (days <= 7)  return 4
  if (days <= 14) return 3
  if (days <= 30) return 2
  return 1
}

export function scoreJob(job, profile) {
  const ts = titleScore(job.title, profile.preferredTitles || [])
  const ss = skillScore(job, profile.skills || [])
  const ls = locationScore(job, profile.locationPreferences || [])
  const es = experienceScore(job, profile.experienceLevel || 'junior_mid')
  const rs = recencyScore(job.postedDate)
  const total = ts + ss + ls + es + rs
  return Math.min(100, total)
}

export function getMatchLevel(score) {
  if (score >= 80) return { level: 'excellent', label: 'Excellent', class: 'excellent' }
  if (score >= 60) return { level: 'good',      label: 'Good',      class: 'good'      }
  if (score >= 40) return { level: 'possible',  label: 'Possible',  class: 'possible'  }
  return              { level: 'low',       label: 'Low',       class: 'low'       }
}

export function getMatchedSkills(job, userSkills) {
  const searchText = (job.title + ' ' + job.description + ' ' + (job.tags || []).join(' ')).toLowerCase()
  return userSkills.filter(skill => {
    const keywords = SKILL_KEYWORDS[skill] || [skill.toLowerCase()]
    return keywords.some(kw => searchText.includes(kw.toLowerCase()))
  })
}

export function getMissingSkills(job, userSkills) {
  const jobSkills = job.skills || []
  return jobSkills.filter(s => !userSkills.some(us => us.toLowerCase().includes(s.toLowerCase())))
}

export function scoreAndSortJobs(jobs, profile) {
  return jobs
    .map(job => ({ ...job, matchScore: scoreJob(job, profile) }))
    .sort((a, b) => b.matchScore - a.matchScore)
}
