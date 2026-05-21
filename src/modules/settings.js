import { storage } from './storage.js'
import { DEFAULT_PROFILE, SUGGESTED_SKILLS } from '../utils/constants.js'
import { showToast } from './alerts.js'
import { requestNotificationPermission } from './alerts.js'

export function renderSettingsPage(profile) {
  return `
    <div style="max-width:600px">
      <div class="card" style="margin-bottom:var(--space-6)">
        <div style="padding:var(--space-6)">
          <div class="section-title" style="margin-bottom:var(--space-5)">Profile</div>
          <div style="display:flex;flex-direction:column;gap:var(--space-5)">
            <div class="form-group">
              <label class="form-label">Your name</label>
              <input class="form-input" id="set-name" type="text" value="${profile.name || ''}">
            </div>
            <div class="form-group">
              <label class="form-label">Experience level</label>
              <select class="form-input" id="set-level">
                <option value="junior"     ${profile.experienceLevel === 'junior' ? 'selected' : ''}>Junior (0–2 years)</option>
                <option value="junior_mid" ${profile.experienceLevel === 'junior_mid' ? 'selected' : ''}>Junior–Mid (1–4 years)</option>
                <option value="mid"        ${profile.experienceLevel === 'mid' ? 'selected' : ''}>Mid-level (3–6 years)</option>
                <option value="senior"     ${profile.experienceLevel === 'senior' ? 'selected' : ''}>Senior (6+ years)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Skills (comma separated)</label>
              <input class="form-input" id="set-skills" type="text"
                value="${(profile.skills || []).join(', ')}"
                placeholder="Python, React, Networking…">
            </div>
            <div class="form-group">
              <label class="form-label">Preferred job titles (comma separated)</label>
              <input class="form-input" id="set-titles" type="text"
                value="${(profile.preferredTitles || []).join(', ')}"
                placeholder="Network Engineer, Software Developer…">
            </div>
            <div class="form-group">
              <label class="form-label">Target companies (comma separated)</label>
              <input class="form-input" id="set-companies" type="text"
                value="${(profile.targetCompanies || []).join(', ')}"
                placeholder="Safaricom, Nokia, Microsoft…">
            </div>
            <div class="form-group">
              <label class="form-label">Location preferences</label>
              <div style="display:flex;gap:var(--space-2);flex-wrap:wrap">
                ${['Kenya', 'Remote', 'Worldwide'].map(loc => `
                  <button class="filter-pill${(profile.locationPreferences || []).includes(loc) ? ' active' : ''}"
                    onclick="this.classList.toggle('active');window._settings.toggleLoc('${loc}',this.classList.contains('active'))">
                    ${loc}</button>`).join('')}
              </div>
            </div>
          </div>
          <div style="margin-top:var(--space-6)">
            <button class="btn btn-primary" onclick="window._settings.saveProfile()">Save changes</button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:var(--space-6)">
        <div style="padding:var(--space-6)">
          <div class="section-title" style="margin-bottom:var(--space-5)">Notifications</div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-4)">
            <div>
              <div style="font-size:var(--text-sm);font-weight:var(--weight-medium);color:var(--text-primary)">Browser notifications</div>
              <div style="font-size:var(--text-xs);color:var(--text-tertiary);margin-top:2px">Get notified when new high-match jobs appear</div>
            </div>
            <button class="btn ${profile.notificationsEnabled ? 'btn-primary' : 'btn-secondary'} btn-sm"
              id="notif-toggle-btn" onclick="window._settings.toggleNotifications()">
              ${profile.notificationsEnabled ? 'Enabled' : 'Enable'}
            </button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:var(--space-6)">
        <div style="padding:var(--space-6)">
          <div class="section-title" style="margin-bottom:var(--space-5)">Data</div>
          <div style="display:flex;flex-direction:column;gap:var(--space-3)">
            <button class="btn btn-secondary" onclick="window._settings.exportData()">Export all data (JSON)</button>
            <button class="btn btn-secondary" onclick="window._settings.clearCache()">Clear job cache (force refresh)</button>
            <button class="btn btn-danger" onclick="window._settings.resetApp()">Reset everything</button>
          </div>
        </div>
      </div>

      <div style="font-size:var(--text-xs);color:var(--text-disabled);text-align:center;padding-bottom:var(--space-8)">
        PersonaHire v1.0 · Built for Boniface Mundia
      </div>
    </div>`
}

export function initSettingsHandlers(profile, onProfileUpdate) {
  let localLocs = [...(profile.locationPreferences || [])]

  window._settings = {
    toggleLoc(loc, add) {
      if (add) { if (!localLocs.includes(loc)) localLocs.push(loc) }
      else localLocs = localLocs.filter(l => l !== loc)
    },
    saveProfile() {
      const name     = document.getElementById('set-name')?.value.trim() || profile.name
      const level    = document.getElementById('set-level')?.value || profile.experienceLevel
      const skills   = document.getElementById('set-skills')?.value.split(',').map(s => s.trim()).filter(Boolean)
      const titles   = document.getElementById('set-titles')?.value.split(',').map(s => s.trim()).filter(Boolean)
      const companies = document.getElementById('set-companies')?.value.split(',').map(s => s.trim()).filter(Boolean)
      const updated = { ...profile, name, experienceLevel: level, skills, preferredTitles: titles, targetCompanies: companies, locationPreferences: localLocs }
      storage.set('user_profile', updated)
      storage.remove('jobs_cache')
      showToast('Profile saved', 'Your dashboard will refresh with new rankings', 'success')
      onProfileUpdate(updated)
    },
    async toggleNotifications() {
      const granted = await requestNotificationPermission()
      if (granted) {
        const updated = { ...profile, notificationsEnabled: true }
        storage.set('user_profile', updated)
        const btn = document.getElementById('notif-toggle-btn')
        if (btn) { btn.className = 'btn btn-primary btn-sm'; btn.textContent = 'Enabled' }
        showToast('Notifications enabled', 'You\'ll be notified of new matches', 'success')
      } else {
        showToast('Permission denied', 'Please allow notifications in your browser settings', 'warning')
      }
    },
    exportData() {
      const data = {
        profile: storage.get('user_profile'),
        savedJobs: storage.get('saved_jobs'),
        pipeline: storage.get('pipeline'),
        dismissedJobs: storage.get('dismissed_jobs'),
        alerts: storage.get('alerts')
      }
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url; a.download = 'personahire-export.json'; a.click()
      URL.revokeObjectURL(url)
      showToast('Data exported', '', 'success', 2000)
    },
    clearCache() {
      storage.remove('jobs_cache')
      showToast('Cache cleared', 'Jobs will refresh on next load', 'info', 2000)
    },
    resetApp() {
      if (!confirm('This will delete all your data. Are you sure?')) return
      storage.clear()
      window.location.reload()
    }
  }
}
