import { storage } from './storage.js'
import { fetchAllJobs, getCachedJobs } from './jobFetcher.js'
import { scoreAndSortJobs, getMatchLevel } from './skillMatcher.js'
import { renderJobCard, initJobCardHandlers } from './jobCard.js'
import { generateMarketInsights, generateCareerTip, getSkillCoverage } from './aiAdvisor.js'
import { showToast, notifyNewJobs } from './alerts.js'
import { getGreeting, debounce, escapeHtml } from '../utils/helpers.js'
import { JOBS_PER_PAGE, QUICK_LINKS } from '../utils/constants.js'

const ICONS = {
  refresh:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="23,4 23,10 17,10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg>`,
  search:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>`,
  briefcase:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>`,
  check:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20,6 9,17 4,12"/></svg>`,
  chart:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  bulb:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21h6m-6-3h6m-5.27-4A4 4 0 018 10a4 4 0 118 0 4 4 0 01-2.73 3.99L13 17H11l-.27-.01z"/></svg>`
}

let allJobs = []
let filteredJobs = []
let displayCount = JOBS_PER_PAGE
let currentFilter = 'all'
let currentSort = 'match'
let searchQuery = ''
let profile = {}

export async function initDashboard(userProfile) {
  profile = userProfile
  initJobCardHandlers(profile)

  const dashPage = document.getElementById('page-dashboard')
  if (!dashPage) return

  dashPage.innerHTML = buildDashboardShell(userProfile)
  renderSkeletonFeed()

  await loadAndRenderJobs(false)
  renderRightPanel()
}

function buildDashboardShell(p) {
  return `
    <div class="dashboard-greeting">
      <div class="greeting-text">${getGreeting(p.name)}</div>
      <div class="greeting-sub">Here's your personalized job feed, ranked for your profile.</div>
    </div>
    <div class="stats-grid" id="stats-grid">
      ${buildStatsSkeleton()}
    </div>
    <div class="dashboard-grid">
      <div class="dashboard-main">
        <div class="feed-controls">
          <div class="search-bar" style="flex:1;min-width:200px">
            ${ICONS.search}
            <input class="form-input" id="job-search" placeholder="Search jobs, companies, skills…"
              oninput="window._dashboard.onSearch(this.value)">
          </div>
          <div class="feed-sort">
            <label>Sort:</label>
            <select class="form-input" onchange="window._dashboard.onSort(this.value)">
              <option value="match">Best Match</option>
              <option value="date">Most Recent</option>
              <option value="company">Company A–Z</option>
            </select>
          </div>
        </div>
        <div class="filter-row" style="margin-bottom:var(--space-4)">
          ${['all','remote','onsite','hybrid','kenya'].map(f => `
            <button class="filter-pill${f === 'all' ? ' active' : ''}"
              onclick="window._dashboard.onFilter('${f}')">
              ${f === 'all' ? 'All Jobs' : f === 'kenya' ? 'Kenya' : f.charAt(0).toUpperCase()+f.slice(1)}
            </button>`).join('')}
        </div>
        <div class="refresh-bar">
          <span id="last-refresh-label">Loading…</span>
          <button class="refresh-btn" id="refresh-btn" onclick="window._dashboard.refresh()">
            ${ICONS.refresh} Refresh
          </button>
        </div>
        <div class="job-feed" id="job-feed"></div>
      </div>
      <div class="dashboard-sidebar-right" id="dashboard-right"></div>
    </div>`
}

function buildStatsSkeleton() {
  return ['Total Jobs','New Today','Great Matches','Applied'].map(label => `
    <div class="stat-card">
      <div class="skeleton skeleton-line short" style="height:28px;margin-bottom:6px"></div>
      <div class="stat-label">${label}</div>
    </div>`).join('')
}

function renderSkeletonFeed() {
  const feed = document.getElementById('job-feed')
  if (!feed) return
  feed.innerHTML = Array(4).fill(0).map(() => `
    <div class="skeleton-card">
      <div style="display:flex;gap:12px;margin-bottom:12px">
        <div class="skeleton" style="width:44px;height:44px;border-radius:10px;flex-shrink:0"></div>
        <div style="flex:1">
          <div class="skeleton skeleton-line medium" style="margin-bottom:8px"></div>
          <div class="skeleton skeleton-line short"></div>
        </div>
      </div>
      <div class="skeleton skeleton-line full"></div>
    </div>`).join('')
}

async function loadAndRenderJobs(forceRefresh = false) {
  const refreshBtn = document.getElementById('refresh-btn')
  if (refreshBtn) refreshBtn.classList.add('spinning')

  try {
    const fetched = await fetchAllJobs(forceRefresh)
    const prevCount = allJobs.length
    allJobs = scoreAndSortJobs(fetched, profile)
    storage.set('jobs_ranked', allJobs)

    if (forceRefresh && prevCount > 0) {
      const newJobs = allJobs.filter(j => !getCachedJobs().some(c => c.id === j.id))
      if (newJobs.length) notifyNewJobs(newJobs, profile)
    }

    renderStats()
    applyFiltersAndRender()
    updateRefreshLabel()
  } catch (e) {
    allJobs = scoreAndSortJobs(getCachedJobs(), profile)
    storage.set('jobs_ranked', allJobs)
    applyFiltersAndRender()
    renderStats()
  } finally {
    if (refreshBtn) refreshBtn.classList.remove('spinning')
  }
}

function renderStats() {
  const grid = document.getElementById('stats-grid')
  if (!grid) return
  const saved = (storage.get('saved_jobs', [])).length
  const pipeline = storage.get('pipeline', {})
  const applied = (pipeline.applied || []).length
  const interviews = (pipeline.interview || []).length + (pipeline.phone_screen || []).length
  const great = allJobs.filter(j => j.matchScore >= 80).length
  const newToday = allJobs.filter(j => {
    const d = new Date(j.postedDate)
    return (Date.now() - d) < 86400000
  }).length

  const stats = [
    { value: allJobs.length, label: 'Total Jobs',    change: null },
    { value: newToday,       label: 'New Today',     change: null },
    { value: great,          label: 'Great Matches', change: null, color: 'var(--green)'  },
    { value: applied,        label: 'Applied',       change: null, color: 'var(--blue)'   }
  ]

  grid.innerHTML = stats.map(s => `
    <div class="stat-card">
      <div class="stat-value" style="${s.color ? `color:${s.color}` : ''}">${s.value}</div>
      <div class="stat-label">${s.label}</div>
    </div>`).join('')
}

function applyFiltersAndRender() {
  let jobs = [...allJobs]
  const dismissed = storage.get('dismissed_jobs', [])
  jobs = jobs.filter(j => !dismissed.includes(j.id))

  if (searchQuery) {
    const q = searchQuery.toLowerCase()
    jobs = jobs.filter(j =>
      j.title.toLowerCase().includes(q) ||
      j.company.toLowerCase().includes(q) ||
      j.description.toLowerCase().includes(q) ||
      (j.skills || []).some(s => s.toLowerCase().includes(q))
    )
  }

  if (currentFilter === 'remote')  jobs = jobs.filter(j => j.type === 'remote')
  if (currentFilter === 'onsite')  jobs = jobs.filter(j => j.type === 'onsite')
  if (currentFilter === 'hybrid')  jobs = jobs.filter(j => j.type === 'hybrid')
  if (currentFilter === 'kenya')   jobs = jobs.filter(j => (j.location || '').toLowerCase().includes('kenya'))

  if (currentSort === 'date')    jobs.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate))
  if (currentSort === 'company') jobs.sort((a, b) => a.company.localeCompare(b.company))

  filteredJobs = jobs
  renderFeed()
}

function renderFeed() {
  const feed = document.getElementById('job-feed')
  if (!feed) return
  const page = filteredJobs.slice(0, displayCount)

  if (!page.length) {
    feed.innerHTML = `<div class="empty-state">
      ${ICONS.briefcase}
      <h3>No jobs found</h3>
      <p>Try adjusting your search or filters.</p>
    </div>`
    return
  }

  feed.innerHTML = page.map(job => renderJobCard(job, profile)).join('')

  if (filteredJobs.length > displayCount) {
    const more = document.createElement('button')
    more.className = 'load-more-btn'
    more.textContent = `Show more (${filteredJobs.length - displayCount} remaining)`
    more.onclick = () => { displayCount += JOBS_PER_PAGE; renderFeed() }
    feed.appendChild(more)
  }
}

function renderRightPanel() {
  const panel = document.getElementById('dashboard-right')
  if (!panel) return

  const coverage = getSkillCoverage(allJobs, profile.skills || [])
  const tip = generateCareerTip(profile, null)

  panel.innerHTML = `
    <div>
      <div class="widget">
        <div class="widget-title">Quick Search</div>
        <div class="quick-links">
          ${QUICK_LINKS.map(link => `
            <a class="quick-link-item" href="${escapeHtml(link.url)}" target="_blank" rel="noopener">
              ${ICONS.external}
              <span>${link.name}</span>
              <span class="external-icon">${ICONS.external}</span>
            </a>`).join('')}
        </div>
      </div>

      ${coverage.length ? `
      <div class="widget">
        <div class="widget-title">Your Skill Coverage</div>
        <div class="skill-overview">
          ${coverage.slice(0, 6).map(s => `
            <div class="skill-row">
              <span class="skill-row-label" title="${s.skill}">${s.skill}</span>
              <div class="skill-bar-track">
                <div class="skill-bar-fill ${s.pct >= 50 ? 'high' : s.pct >= 25 ? 'medium' : 'low'}"
                  style="width:${s.pct}%"></div>
              </div>
              <span class="skill-row-pct">${s.pct}%</span>
            </div>`).join('')}
        </div>
      </div>` : ''}

      <div class="widget">
        <div class="widget-title">${ICONS.bulb} Career Insight</div>
        <div class="market-tip">${tip}</div>
      </div>
    </div>`
}

function updateRefreshLabel() {
  const el = document.getElementById('last-refresh-label')
  if (el) el.textContent = `${allJobs.length} jobs · Updated now`
}

const debouncedSearch = debounce((q) => {
  searchQuery = q
  displayCount = JOBS_PER_PAGE
  applyFiltersAndRender()
}, 300)

window._dashboard = {
  onSearch: debouncedSearch,
  onFilter(filter) {
    currentFilter = filter
    displayCount = JOBS_PER_PAGE
    document.querySelectorAll('.filter-pill').forEach(p => {
      p.classList.toggle('active', p.textContent.trim().toLowerCase().replace(/\s/g,'') === filter ||
        (filter === 'all' && p.textContent.trim() === 'All Jobs'))
    })
    applyFiltersAndRender()
  },
  onSort(sort) {
    currentSort = sort
    applyFiltersAndRender()
  },
  async refresh() {
    displayCount = JOBS_PER_PAGE
    await loadAndRenderJobs(true)
    showToast('Jobs refreshed', `${allJobs.length} jobs loaded`, 'success', 2500)
  }
}
