import { SKILL_KEYWORDS } from '../utils/constants.js'
import { getMatchedSkills, getMissingSkills } from './skillMatcher.js'
import { truncate } from '../utils/helpers.js'

export function generateJobSummary(job, profile) {
  const matched = getMatchedSkills(job, profile.skills || [])
  const missing = getMissingSkills(job, profile.skills || [])
  const desc = truncate(job.description, 400)

  const whyMatches = []
  if (matched.length) whyMatches.push(`Your skills in <strong>${matched.slice(0, 3).join(', ')}</strong> are directly relevant.`)
  if (job.type === 'remote' && (profile.locationPreferences || []).includes('Remote')) {
    whyMatches.push('This is a remote role matching your location preferences.')
  }
  if ((job.location || '').toLowerCase().includes('kenya') && (profile.locationPreferences || []).includes('Kenya')) {
    whyMatches.push('Based in Kenya — ideal for your local preference.')
  }

  const tips = generateApplicationTips(job, profile)

  return { matched, missing, description: desc, whyMatches, tips }
}

function generateApplicationTips(job, profile) {
  const tips = []
  const title = job.title.toLowerCase()
  const isRemote = job.type === 'remote'

  if (isRemote) {
    tips.push('Emphasize your ability to work independently and communicate asynchronously.')
  }
  if (title.includes('engineer') || title.includes('developer')) {
    tips.push('Include links to relevant projects on GitHub or a portfolio site.')
  }
  if (title.includes('network') || title.includes('telecom')) {
    tips.push('Highlight any certifications (CCNA, CCNP) or hands-on lab experience.')
  }
  if (title.includes('data')) {
    tips.push('Showcase a data project with clear business impact metrics.')
  }
  tips.push('Tailor your CV summary to mirror key phrases from the job description.')

  return tips.slice(0, 3)
}

export function generateMarketInsights(jobs, profile) {
  if (!jobs.length) return []

  const skillCounts = {}
  for (const job of jobs) {
    const text = (job.title + ' ' + job.description).toLowerCase()
    for (const [skill, keywords] of Object.entries(SKILL_KEYWORDS)) {
      if (keywords.some(kw => text.includes(kw.toLowerCase()))) {
        skillCounts[skill] = (skillCounts[skill] || 0) + 1
      }
    }
  }

  const topSkills = Object.entries(skillCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([skill, count]) => ({
      skill,
      count,
      pct: Math.round((count / jobs.length) * 100),
      userHas: (profile.skills || []).includes(skill)
    }))

  const remoteCount = jobs.filter(j => j.type === 'remote').length
  const kenyaCount = jobs.filter(j => (j.location || '').toLowerCase().includes('kenya')).length
  const perfectMatches = jobs.filter(j => (j.matchScore || 0) >= 80).length
  const goodMatches = jobs.filter(j => (j.matchScore || 0) >= 60).length

  return { topSkills, remoteCount, kenyaCount, perfectMatches, goodMatches, total: jobs.length }
}

export function generateCareerTip(profile, insights) {
  const tips = [
    `Your telecom and networking background makes you competitive for Africa's growing 5G rollout market — highlight your RF or fiber experience prominently.`,
    `Python is in the top 5 most requested skills globally. Even basic scripting projects show initiative for network/telecom roles.`,
    `Consider pursuing a free CCNA prep course — Cisco certification adds significant weight to network engineer applications.`,
    `Kenya's tech ecosystem is growing fast. LinkedIn Kenya has active hiring from Safaricom, Equity Bank, and international NGOs.`,
    `For remote roles, a strong GitHub profile with 2–3 relevant projects can replace years of listed experience.`,
    `Project management skills (PMP/Agile) combined with your engineering background open hybrid PM-Engineer roles at higher salaries.`,
    `Huawei, Nokia, and Ericsson hire regularly in East Africa. Direct applications via their career portals often beat job boards.`
  ]
  return tips[Math.floor(Math.random() * tips.length)]
}

export function getSkillCoverage(jobs, userSkills) {
  if (!jobs.length || !userSkills.length) return []
  return userSkills.map(skill => {
    const keywords = SKILL_KEYWORDS[skill] || [skill.toLowerCase()]
    const matching = jobs.filter(j => {
      const text = (j.title + ' ' + j.description).toLowerCase()
      return keywords.some(kw => text.includes(kw.toLowerCase()))
    })
    return {
      skill,
      count: matching.length,
      pct: Math.round((matching.length / jobs.length) * 100)
    }
  }).sort((a, b) => b.count - a.count)
}
