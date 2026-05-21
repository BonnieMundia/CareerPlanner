import { storage } from './storage.js'
import { getMatchLevel, getMatchedSkills } from './skillMatcher.js'
import { generateJobSummary } from './aiAdvisor.js'
import { timeAgo, escapeHtml, truncate } from '../utils/helpers.js'
import { showToast } from './alerts.js'

const ICONS = {
  location: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>`,
  remote:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  link:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  star:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>`,
  starFill: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>`,
  dismiss:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  brain:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.5 2A2.5 2.5 0 017 4.5v.5a2.5 2.5 0 010 5v.5a2.5 2.5 0 012.5 2.5h5A2.5 2.5 0 0117 10.5V10a2.5 2.5 0 010-5v-.5A2.5 2.5 0 0114.5 2h-5z"/><path d="M9.5 12.5v9"/><path d="M14.5 12.5v9"/></svg>`,
  check:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20,6 9,17 4,12"/></svg>`,
  x:        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  info:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  salary:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>`
}

function getCompanyInitial(company) {
  return (company || 'C').charAt(0).toUpperCase()
}

function getTypeTag(type) {
  const map = {
    remote:  { label: 'Remote',  cls: 'tag-teal'   },
    hybrid:  { label: 'Hybrid',  cls: 'tag-indigo'  },
    onsite:  { label: 'On-site', cls: 'tag-muted'   }
  }
  return map[type] || map.onsite
}

export function renderJobCard(job, profile) {
  const { matchScore = 0 } = job
  const matchInfo = getMatchLevel(matchScore)
  const matched = getMatchedSkills(job, profile.skills || [])
  const saved = isJobSaved(job.id)
  const dismissed = isJobDismissed(job.id)
  const typeTag = getTypeTag(job.type)
  const allJobSkills = (job.skills || []).slice(0, 6)

  return `
    <article class="job-card${dismissed ? ' dismissed' : ''}" data-job-id="${job.id}" id="card-${job.id}">
      <div class="job-card-top">
        <div class="company-logo">${getCompanyInitial(job.company)}</div>
        <div class="job-card-meta">
          <div class="job-title" title="${escapeHtml(job.title)}">${escapeHtml(job.title)}</div>
          <div class="company-name">${escapeHtml(job.company)}</div>
        </div>
        <div class="match-badge">
          <div class="match-circle ${matchInfo.class}">${matchScore}</div>
          <div class="match-label">${matchInfo.label}</div>
        </div>
      </div>

      <div class="job-card-info">
        ${job.location ? `<span class="info-item">${ICONS.location} ${escapeHtml(truncate(job.location, 30))}</span>` : ''}
        <span class="info-item">${ICONS.clock} ${timeAgo(job.postedDate)}</span>
        ${job.salary ? `<span class="info-item">${ICONS.salary} ${escapeHtml(job.salary)}</span>` : ''}
        <span class="tag ${typeTag.cls}" style="margin-left:auto">${typeTag.label}</span>
        <span class="source-badge source-${job.source}">${job.source}</span>
      </div>

      ${allJobSkills.length ? `
        <div class="skill-chips">
          ${allJobSkills.map(s => `
            <span class="skill-chip ${matched.some(m => m.toLowerCase() === s.toLowerCase()) ? 'matched' : 'unmatched'}">${escapeHtml(s)}</span>
          `).join('')}
        </div>` : ''}

      <div class="job-card-actions">
        <button class="action-btn save-btn${saved ? ' saved' : ''}" onclick="window._jobCard.toggleSave('${job.id}')" title="${saved ? 'Unsave' : 'Save'}">
          ${saved ? ICONS.starFill : ICONS.star} ${saved ? 'Saved' : 'Save'}
        </button>
        <button class="action-btn" onclick="window._jobCard.toggleSummary('${job.id}')" title="AI Summary">
          ${ICONS.brain} Summary
        </button>
        <button class="action-btn" onclick="window._jobCard.dismiss('${job.id}')" title="Dismiss">
          ${ICONS.dismiss}
        </button>
        <a class="action-btn apply-btn" href="${escapeHtml(job.url)}" target="_blank" rel="noopener">
          ${ICONS.link} Apply
        </a>
      </div>

      <div class="job-detail-panel" id="panel-${job.id}"></div>
    </article>`
}

export function initJobCardHandlers(profile) {
  window._jobCard = {
    toggleSave(jobId) {
      const saved = isJobSaved(jobId)
      if (saved) {
        removeSavedJob(jobId)
        showToast('Job removed', '', 'info', 2000)
      } else {
        saveJob(jobId)
        addToPipeline(jobId, profile)
        showToast('Job saved', 'Added to your pipeline', 'success', 2500)
      }
      const btn = document.querySelector(`#card-${jobId} .save-btn`)
      if (btn) {
        const isSaved = isJobSaved(jobId)
        btn.classList.toggle('saved', isSaved)
        btn.innerHTML = `${isSaved ? ICONS.starFill : ICONS.star} ${isSaved ? 'Saved' : 'Save'}`
      }
    },
    toggleSummary(jobId) {
      const panel = document.getElementById(`panel-${jobId}`)
      if (!panel) return
      const isOpen = panel.classList.contains('open')
      if (isOpen) {
        panel.classList.remove('open')
        return
      }
      const allJobs = storage.get('jobs_ranked', [])
      const job = allJobs.find(j => j.id === jobId)
      if (!job) { panel.classList.toggle('open'); return }
      const summary = generateJobSummary(job, profile)
      panel.innerHTML = renderSummaryPanel(summary)
      panel.classList.add('open')
    },
    dismiss(jobId) {
      dismissJob(jobId)
      const card = document.getElementById(`card-${jobId}`)
      if (card) {
        card.style.transition = 'opacity 0.3s, transform 0.3s'
        card.style.opacity = '0'
        card.style.transform = 'translateX(20px)'
        setTimeout(() => card.remove(), 300)
      }
    }
  }
}

function renderSummaryPanel(summary) {
  return `
    <div class="ai-summary-section">
      <div class="ai-summary-header">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
        AI Summary
      </div>
      <div class="ai-summary-content">${summary.description || 'No description available.'}</div>
    </div>
    ${summary.whyMatches.length ? `
    <div class="match-details">
      ${summary.whyMatches.map(w => `
        <div class="match-row">
          <span class="match-row-icon check">${ICONS.check}</span>
          <span class="match-row-text">${w}</span>
        </div>`).join('')}
    </div>` : ''}
    ${summary.missing.length ? `
    <div class="match-details" style="margin-top:var(--space-2)">
      <div class="match-row">
        <span class="match-row-icon x">${ICONS.x}</span>
        <span class="match-row-text">Skills to develop: <strong>${summary.missing.join(', ')}</strong></span>
      </div>
    </div>` : ''}
    ${summary.tips.length ? `
    <div class="match-details" style="margin-top:var(--space-3);padding-top:var(--space-3);border-top:1px solid var(--separator)">
      <div style="font-size:var(--text-xs);color:var(--text-tertiary);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:var(--space-2)">Application tips</div>
      ${summary.tips.map(t => `
        <div class="match-row">
          <span class="match-row-icon info">${ICONS.info}</span>
          <span class="match-row-text">${t}</span>
        </div>`).join('')}
    </div>` : ''}`
}

function isJobSaved(id) {
  return (storage.get('saved_jobs', [])).includes(id)
}

function saveJob(id) {
  const saved = storage.get('saved_jobs', [])
  if (!saved.includes(id)) storage.set('saved_jobs', [...saved, id])
}

function removeSavedJob(id) {
  storage.set('saved_jobs', (storage.get('saved_jobs', [])).filter(i => i !== id))
}

function isJobDismissed(id) {
  return (storage.get('dismissed_jobs', [])).includes(id)
}

function dismissJob(id) {
  const dismissed = storage.get('dismissed_jobs', [])
  if (!dismissed.includes(id)) storage.set('dismissed_jobs', [...dismissed, id])
}

function addToPipeline(jobId, profile) {
  const pipeline = storage.get('pipeline', {})
  if (!pipeline.saved) pipeline.saved = []
  const allJobs = storage.get('jobs_ranked', [])
  const job = allJobs.find(j => j.id === jobId)
  if (!job) return
  if (!pipeline.saved.some(c => c.jobId === jobId)) {
    pipeline.saved.push({
      jobId,
      title: job.title,
      company: job.company,
      url: job.url,
      addedAt: new Date().toISOString(),
      notes: ''
    })
    storage.set('pipeline', pipeline)
  }
}
