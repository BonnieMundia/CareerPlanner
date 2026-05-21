import './styles/main.css'
import './styles/onboarding.css'
import './styles/dashboard.css'
import './styles/jobcard.css'
import './styles/pipeline.css'
import './styles/alerts.css'

import { storage } from './modules/storage.js'
import { initOnboarding } from './modules/onboarding.js'
import { initDashboard } from './modules/dashboard.js'
import { renderPipelinePage, initPipelineHandlers } from './modules/pipeline.js'
import { renderSettingsPage, initSettingsHandlers } from './modules/settings.js'
import { renderAlertsPage, updateAlertBadge } from './modules/alerts.js'
import { getInitials } from './utils/helpers.js'
import { POLL_INTERVAL } from './utils/constants.js'
import { fetchAllJobs } from './modules/jobFetcher.js'
import { scoreAndSortJobs } from './modules/skillMatcher.js'
import { notifyNewJobs } from './modules/alerts.js'

const ICONS = {
  logo:      `<svg viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="#0a84ff"/><path d="M12 20h16M20 12v16" stroke="white" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  pipeline:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="2" y="4" width="6" height="16" rx="2"/><rect x="10" y="4" width="6" height="12" rx="2"/><rect x="18" y="4" width="4" height="8" rx="2"/></svg>`,
  insights:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/></svg>`,
  alerts:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>`,
  settings:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
  chart:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  bulb:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0018 8 6 6 0 006 8c0 1 .23 2.23 1.5 3.5.75.76 1.23 1.52 1.41 2.5"/></svg>`
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard',    icon: ICONS.dashboard },
  { id: 'pipeline',  label: 'Applications', icon: ICONS.pipeline  },
  { id: 'insights',  label: 'Insights',     icon: ICONS.insights  },
  { id: 'alerts',    label: 'Alerts',       icon: ICONS.alerts, badge: true },
  { id: 'settings',  label: 'Settings',     icon: ICONS.settings  }
]

let currentPage = 'dashboard'
let appProfile = null

function buildAppShell(profile) {
  const initials = getInitials(profile.name)
  return `
    <div class="app-layout">
      <aside class="sidebar">
        <a class="sidebar-brand" href="#dashboard">
          ${ICONS.logo}
          <span class="sidebar-brand-text">PersonaHire</span>
        </a>
        <nav class="sidebar-nav">
          ${NAV_ITEMS.map(item => `
            <button class="nav-item${item.id === 'dashboard' ? ' active' : ''}"
              data-page="${item.id}" onclick="window._app.navigate('${item.id}')">
              ${item.icon}
              <span>${item.label}</span>
              ${item.badge ? `<span class="nav-badge" data-for="alerts" style="display:none">0</span>` : ''}
            </button>`).join('')}
        </nav>
        <div class="sidebar-footer">
          <div class="user-avatar-row" onclick="window._app.navigate('settings')">
            <div class="user-avatar">${initials}</div>
            <div class="user-info">
              <div class="user-name">${profile.name}</div>
              <div class="user-role">${profile.experienceLevel?.replace('_', '–') || 'Engineer'}</div>
            </div>
          </div>
        </div>
      </aside>

      <main class="main-content">
        <div id="page-dashboard" class="page active">
          <div style="padding:var(--space-8)">Loading dashboard…</div>
        </div>
        <div id="page-pipeline" class="page" style="padding:var(--space-8)">
          <div class="page-header">
            <h1 class="page-title">Applications</h1>
            <p class="page-subtitle">Track your job application pipeline</p>
          </div>
          <div class="pipeline-content"></div>
        </div>
        <div id="page-insights" class="page" style="padding:var(--space-8)">
          <div class="page-header">
            <h1 class="page-title">Insights</h1>
            <p class="page-subtitle">AI-powered market analysis for your skills</p>
          </div>
          <div id="insights-content"></div>
        </div>
        <div id="page-alerts" class="page" style="padding:var(--space-8)">
          <div class="page-header">
            <h1 class="page-title">Alerts</h1>
            <p class="page-subtitle">Notifications and activity history</p>
          </div>
          <div id="alerts-content"></div>
        </div>
        <div id="page-settings" class="page" style="padding:var(--space-8)">
          <div class="page-header">
            <h1 class="page-title">Settings</h1>
            <p class="page-subtitle">Manage your profile and preferences</p>
          </div>
          <div id="settings-content"></div>
        </div>
      </main>
    </div>`
}

function buildInsightsPage(profile) {
  const jobs = storage.get('jobs_ranked', [])
  if (!jobs.length) {
    return `<div class="empty-state">
      ${ICONS.chart}
      <h3>No data yet</h3>
      <p>Visit the Dashboard first to load job data.</p>
    </div>`
  }

  const totalJobs = jobs.length
  const remoteJobs = jobs.filter(j => j.type === 'remote').length
  const kenyaJobs = jobs.filter(j => (j.location || '').toLowerCase().includes('kenya')).length
  const excellentMatches = jobs.filter(j => j.matchScore >= 80).length
  const goodMatches = jobs.filter(j => j.matchScore >= 60 && j.matchScore < 80).length

  const skillMap = {}
  for (const job of jobs) {
    for (const skill of (job.skills || [])) {
      skillMap[skill] = (skillMap[skill] || 0) + 1
    }
  }
  const topSkills = Object.entries(skillMap).sort((a,b)=>b[1]-a[1]).slice(0,10)

  return `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:var(--space-6)">
      <div class="card" style="padding:var(--space-6)">
        <div class="widget-title" style="margin-bottom:var(--space-5)">${ICONS.chart} Market Overview</div>
        <div style="display:flex;flex-direction:column;gap:var(--space-4)">
          ${[
            { label: 'Total jobs loaded',    value: totalJobs,        color: '' },
            { label: 'Remote positions',     value: remoteJobs,       color: 'var(--teal)' },
            { label: 'Kenya-based roles',    value: kenyaJobs,        color: 'var(--green)' },
            { label: 'Excellent matches',    value: excellentMatches, color: 'var(--green)' },
            { label: 'Good matches',         value: goodMatches,      color: 'var(--blue)' }
          ].map(s => `
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:var(--text-sm);color:var(--text-secondary)">${s.label}</span>
              <span style="font-size:var(--text-base);font-weight:var(--weight-semibold);color:${s.color || 'var(--text-primary)'}">${s.value}</span>
            </div>`).join('')}
        </div>
      </div>

      <div class="card" style="padding:var(--space-6)">
        <div class="widget-title" style="margin-bottom:var(--space-5)">${ICONS.chart} In-Demand Skills</div>
        <div style="display:flex;flex-direction:column;gap:var(--space-3)">
          ${topSkills.map(([skill, count]) => {
            const pct = Math.round((count / totalJobs) * 100)
            const hasIt = (profile.skills || []).includes(skill)
            return `
              <div style="display:flex;align-items:center;gap:var(--space-3)">
                <span style="font-size:var(--text-xs);color:${hasIt ? 'var(--green)' : 'var(--text-secondary)'};width:140px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${hasIt ? '✓ ' : ''}${skill}
                </span>
                <div style="flex:1;height:4px;background:var(--bg-tertiary);border-radius:2px">
                  <div style="width:${pct}%;height:100%;background:${hasIt ? 'var(--green)' : 'var(--blue)'};border-radius:2px"></div>
                </div>
                <span style="font-size:var(--text-xs);color:var(--text-tertiary);width:28px;text-align:right">${pct}%</span>
              </div>`
          }).join('')}
        </div>
      </div>

      <div class="card" style="padding:var(--space-6)">
        <div class="widget-title" style="margin-bottom:var(--space-5)">${ICONS.bulb} Career Advice</div>
        <div style="display:flex;flex-direction:column;gap:var(--space-3)">
          ${[
            'Your Telecom + Python combination is rare and valuable — highlight both in every application.',
            'Safaricom, Liquid Telecom, and Airtel Kenya post jobs directly on their websites, often before job boards.',
            'CCNA/CCNP certification significantly increases salaries for network engineering roles by 20–40%.',
            'For remote global roles, a clean LinkedIn profile with 500+ connections improves recruiter outreach dramatically.',
            'Upwork and Toptal accept entry-level engineers with strong portfolios — consider building 2–3 showcase projects.'
          ].map(tip => `
            <div style="display:flex;gap:var(--space-3);padding:var(--space-3);background:var(--bg-secondary);border-radius:var(--radius-md)">
              <span style="color:var(--blue);margin-top:1px;flex-shrink:0">${ICONS.bulb}</span>
              <span style="font-size:var(--text-sm);color:var(--text-secondary);line-height:1.6">${tip}</span>
            </div>`).join('')}
        </div>
      </div>

      <div class="card" style="padding:var(--space-6)">
        <div class="widget-title" style="margin-bottom:var(--space-5)">Match Distribution</div>
        ${[
          { label: 'Excellent (80+)', count: excellentMatches, color: 'var(--green)' },
          { label: 'Good (60–79)',    count: goodMatches,      color: 'var(--blue)'  },
          { label: 'Possible (40–59)',count: jobs.filter(j=>j.matchScore>=40&&j.matchScore<60).length, color: 'var(--orange)' },
          { label: 'Low (<40)',       count: jobs.filter(j=>j.matchScore<40).length, color: 'var(--separator-opaque)' }
        ].map(b => {
          const w = totalJobs > 0 ? Math.round((b.count / totalJobs) * 100) : 0
          return `
            <div style="margin-bottom:var(--space-3)">
              <div style="display:flex;justify-content:space-between;margin-bottom:5px">
                <span style="font-size:var(--text-xs);color:var(--text-secondary)">${b.label}</span>
                <span style="font-size:var(--text-xs);color:var(--text-tertiary)">${b.count} (${w}%)</span>
              </div>
              <div style="height:6px;background:var(--bg-tertiary);border-radius:3px">
                <div style="width:${w}%;height:100%;background:${b.color};border-radius:3px;transition:width 0.8s"></div>
              </div>
            </div>`
        }).join('')}
      </div>
    </div>`
}

function setupSettingsPage() {
  const content = document.getElementById('settings-content')
  if (!content) return
  content.innerHTML = renderSettingsPage(appProfile)
  initSettingsHandlers(appProfile, (updated) => {
    appProfile = updated
    setupSettingsPage()
  })
}

window._app = {
  navigate(pageId) {
    if (currentPage === pageId) return
    currentPage = pageId

    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'))
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'))

    const page = document.getElementById(`page-${pageId}`)
    const navBtn = document.querySelector(`.nav-item[data-page="${pageId}"]`)
    if (page) page.classList.add('active')
    if (navBtn) navBtn.classList.add('active')

    window.location.hash = pageId

    if (pageId === 'pipeline') {
      const content = page?.querySelector('.pipeline-content')
      if (content) {
        content.innerHTML = renderPipelinePage()
        initPipelineHandlers()
      }
    }
    if (pageId === 'insights') {
      const content = document.getElementById('insights-content')
      if (content) content.innerHTML = buildInsightsPage(appProfile)
    }
    if (pageId === 'alerts') {
      const content = document.getElementById('alerts-content')
      if (content) content.innerHTML = renderAlertsPage()
    }
    if (pageId === 'settings') {
      setupSettingsPage()
    }
  }
}

function startPolling(profile) {
  setInterval(async () => {
    try {
      const fresh = await fetchAllJobs(true)
      const ranked = scoreAndSortJobs(fresh, profile)
      const prev = storage.get('jobs_ranked', [])
      const newOnes = ranked.filter(j => !prev.some(p => p.id === j.id) && (j.matchScore || 0) >= 70)
      if (newOnes.length) notifyNewJobs(newOnes, profile)
      storage.set('jobs_ranked', ranked)
    } catch { /* silently continue */ }
  }, POLL_INTERVAL)
}

async function boot() {
  // Dismiss loading screen first so onboarding (z-index:1000) isn't blocked by it (z-index:9999)
  await new Promise(resolve => setTimeout(resolve, 700))
  const loadingScreen = document.getElementById('loading-screen')
  if (loadingScreen) {
    loadingScreen.classList.add('fade-out')
    await new Promise(resolve => setTimeout(resolve, 350))
    loadingScreen.remove()
  }

  initOnboarding(async (profile) => {
    appProfile = profile

    const app = document.getElementById('app')
    app.innerHTML = buildAppShell(profile)

    const hash = window.location.hash.replace('#', '') || 'dashboard'
    currentPage = 'dashboard'
    await initDashboard(profile)

    if (hash !== 'dashboard') {
      setTimeout(() => window._app.navigate(hash), 100)
    }

    updateAlertBadge()

    if (profile.notificationsEnabled) {
      startPolling(profile)
    }
  })
}

boot()
