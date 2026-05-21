import { storage } from './storage.js'
import { DEFAULT_PROFILE, SUGGESTED_SKILLS } from '../utils/constants.js'
import { generateId } from '../utils/helpers.js'

const STEPS = ['welcome', 'identity', 'skills', 'preferences', 'complete']

let currentStep = 0
let draftProfile = {}

const ICONS = {
  logo: `<svg viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="#0a84ff"/><path d="M12 20h16M20 12v16" stroke="white" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20,6 9,17 4,12"/></svg>`
}

function buildSkillTags(skills) {
  return skills.map(s => `
    <span class="skill-tag-chip" data-skill="${s}">
      ${s}
      <button class="skill-tag-remove" onclick="removeSkillTag('${s}')" aria-label="Remove">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </span>
  `).join('')
}

function buildSuggestions(existing) {
  return SUGGESTED_SKILLS
    .filter(s => !existing.includes(s))
    .map(s => `<button class="skill-suggestion-btn" onclick="addSkillSuggestion('${s}')">${s}</button>`)
    .join('')
}

function renderStep(step, profile) {
  if (step === 0) return `
    <div class="onboarding-step active" id="step-welcome">
      <div class="success-step" style="padding-top:0">
        <div class="onboarding-brand" style="justify-content:center;margin-bottom:var(--space-8)">
          ${ICONS.logo}<span>PersonaHire</span>
        </div>
        <h1 class="step-title" style="font-size:var(--text-3xl);margin-bottom:var(--space-4)">Your personal job<br>command center.</h1>
        <p class="step-description" style="max-width:360px;margin:0 auto var(--space-10)">
          We'll set up a personalized dashboard that finds the right jobs for your skills — and ranks them for you.
        </p>
        <button class="btn btn-primary btn-lg" onclick="window._onboarding.next()">Get started</button>
      </div>
    </div>`

  if (step === 1) return `
    <div class="onboarding-step active" id="step-identity">
      <h2 class="step-title">Let's personalize<br>your experience</h2>
      <p class="step-description">A few details so we can tailor everything to you.</p>
      <div class="onboarding-fields">
        <div class="form-group">
          <label class="form-label">Your name</label>
          <input class="form-input" id="ob-name" type="text" placeholder="e.g. Boniface Mundia" value="${profile.name || ''}">
        </div>
        <div class="form-group">
          <label class="form-label">Experience level</label>
          <div class="level-grid">
            ${[
              { id: 'junior',     label: 'Junior',     sub: '0–2 years' },
              { id: 'junior_mid', label: 'Junior–Mid',  sub: '1–4 years' },
              { id: 'mid',        label: 'Mid-level',  sub: '3–6 years' },
              { id: 'senior',     label: 'Senior',     sub: '6+ years'  }
            ].map(l => `
              <div class="level-card ${profile.experienceLevel === l.id ? 'selected' : ''}"
                   onclick="window._onboarding.selectLevel('${l.id}')">
                <div class="level-card-title">${l.label}</div>
                <div class="level-card-sub">${l.sub}</div>
              </div>`).join('')}
          </div>
        </div>
      </div>
      <div class="onboarding-nav">
        <button class="btn btn-ghost" onclick="window._onboarding.prev()">Back</button>
        <button class="btn btn-primary btn-lg" onclick="window._onboarding.next()">Continue</button>
      </div>
    </div>`

  if (step === 2) return `
    <div class="onboarding-step active" id="step-skills">
      <h2 class="step-title">What are your<br>top skills?</h2>
      <p class="step-description">Add your skills so we can rank jobs by how well they match you.</p>
      <div class="onboarding-fields">
        <div class="form-group">
          <label class="form-label">Your skills</label>
          <div class="skill-tags-container" id="skill-tags-container" onclick="document.getElementById('skill-input').focus()">
            ${buildSkillTags(profile.skills || [])}
            <input class="skill-tag-input" id="skill-input" placeholder="Type a skill and press Enter…"
              onkeydown="window._onboarding.handleSkillKey(event)">
          </div>
        </div>
        <div>
          <div class="form-label" style="margin-bottom:var(--space-2)">Suggestions</div>
          <div class="skill-suggestions" id="skill-suggestions">
            ${buildSuggestions(profile.skills || [])}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Preferred job titles (comma separated)</label>
          <input class="form-input" id="ob-titles" type="text"
            placeholder="e.g. Network Engineer, Software Developer"
            value="${(profile.preferredTitles || []).join(', ')}">
        </div>
      </div>
      <div class="onboarding-nav">
        <button class="btn btn-ghost" onclick="window._onboarding.prev()">Back</button>
        <button class="btn btn-primary btn-lg" onclick="window._onboarding.next()">Continue</button>
      </div>
    </div>`

  if (step === 3) return `
    <div class="onboarding-step active" id="step-prefs">
      <h2 class="step-title">Where do you<br>want to work?</h2>
      <p class="step-description">Select all that apply — we'll filter and rank jobs accordingly.</p>
      <div class="onboarding-fields">
        <div class="form-group">
          <label class="form-label">Location preferences</label>
          <div class="toggle-group">
            ${['Kenya', 'Remote', 'Worldwide'].map(loc => `
              <button class="toggle-option ${(profile.locationPreferences || []).includes(loc) ? 'selected' : ''}"
                onclick="window._onboarding.toggleLocation('${loc}')">${loc}</button>`).join('')}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Target companies <span style="color:var(--text-disabled)">(optional)</span></label>
          <input class="form-input" id="ob-companies" type="text"
            placeholder="e.g. Safaricom, Airtel, Nokia, Ericsson"
            value="${(profile.targetCompanies || []).join(', ')}">
        </div>
        <div class="form-group">
          <label class="form-label">Enable browser notifications for new matching jobs?</label>
          <div class="toggle-group">
            <button class="toggle-option ${profile.notificationsEnabled ? 'selected' : ''}"
              id="notif-yes" onclick="window._onboarding.toggleNotif(true)">Yes, notify me</button>
            <button class="toggle-option ${!profile.notificationsEnabled ? 'selected' : ''}"
              id="notif-no" onclick="window._onboarding.toggleNotif(false)">Not now</button>
          </div>
        </div>
      </div>
      <div class="onboarding-nav">
        <button class="btn btn-ghost" onclick="window._onboarding.prev()">Back</button>
        <button class="btn btn-primary btn-lg" onclick="window._onboarding.finish()">Start exploring</button>
      </div>
    </div>`

  if (step === 4) return `
    <div class="onboarding-step active" id="step-complete">
      <div class="success-step">
        <div class="success-icon">${ICONS.check}</div>
        <h2 class="step-title">You're all set,<br>${profile.name || 'there'}!</h2>
        <p class="step-description" style="max-width:320px;margin:0 auto var(--space-8)">
          Your personalized job dashboard is ready. We found jobs ranked specifically for your profile.
        </p>
        <button class="btn btn-primary btn-lg" onclick="window._onboarding.launch()">Open my dashboard</button>
      </div>
    </div>`
}

function renderOnboarding() {
  const el = document.createElement('div')
  el.className = 'onboarding-overlay'
  el.id = 'onboarding-overlay'
  el.innerHTML = `
    <div class="onboarding-container">
      <div class="onboarding-step-indicator" id="step-indicator">
        ${STEPS.map((_, i) => `<div class="step-dot ${i === 0 ? 'active' : ''}"></div>`).join('')}
      </div>
      <div id="step-content">${renderStep(0, draftProfile)}</div>
    </div>`
  document.getElementById('app').appendChild(el)
}

function updateStepIndicator(step) {
  const dots = document.querySelectorAll('.step-dot')
  dots.forEach((dot, i) => {
    dot.className = 'step-dot' + (i < step ? ' done' : i === step ? ' active' : '')
  })
}

function saveStepData() {
  if (currentStep === 1) {
    draftProfile.name = document.getElementById('ob-name')?.value.trim() || draftProfile.name
  }
  if (currentStep === 2) {
    const titleInput = document.getElementById('ob-titles')?.value.trim()
    if (titleInput) {
      draftProfile.preferredTitles = titleInput.split(',').map(t => t.trim()).filter(Boolean)
    }
  }
  if (currentStep === 3) {
    const compInput = document.getElementById('ob-companies')?.value.trim()
    if (compInput) {
      draftProfile.targetCompanies = compInput.split(',').map(c => c.trim()).filter(Boolean)
    }
  }
}

export function initOnboarding(onComplete) {
  const saved = storage.get('user_profile')
  if (saved?.onboardingComplete) {
    onComplete(saved)
    return
  }

  draftProfile = { ...DEFAULT_PROFILE, createdAt: new Date().toISOString() }
  currentStep = 0
  renderOnboarding()

  window.removeSkillTag = (skill) => {
    draftProfile.skills = draftProfile.skills.filter(s => s !== skill)
    const container = document.getElementById('skill-tags-container')
    if (container) {
      const input = container.querySelector('.skill-tag-input')
      container.innerHTML = buildSkillTags(draftProfile.skills)
      container.appendChild(input || (() => { const i = document.createElement('input'); i.className = 'skill-tag-input'; i.id = 'skill-input'; i.placeholder = 'Type a skill…'; i.onkeydown = e => window._onboarding.handleSkillKey(e); return i })())
    }
    document.getElementById('skill-suggestions').innerHTML = buildSuggestions(draftProfile.skills)
  }

  window.addSkillSuggestion = (skill) => {
    if (!draftProfile.skills.includes(skill)) {
      draftProfile.skills.push(skill)
      const container = document.getElementById('skill-tags-container')
      if (container) {
        const chip = document.createElement('span')
        chip.innerHTML = `<span class="skill-tag-chip" data-skill="${skill}">${skill}<button class="skill-tag-remove" onclick="removeSkillTag('${skill}')"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></span>`
        const input = container.querySelector('.skill-tag-input')
        container.insertBefore(chip.firstChild, input)
      }
      document.getElementById('skill-suggestions').innerHTML = buildSuggestions(draftProfile.skills)
    }
  }

  window._onboarding = {
    next() {
      saveStepData()
      if (currentStep < STEPS.length - 2) {
        currentStep++
        updateStepIndicator(currentStep)
        document.getElementById('step-content').innerHTML = renderStep(currentStep, draftProfile)
      }
    },
    prev() {
      if (currentStep > 0) {
        currentStep--
        updateStepIndicator(currentStep)
        document.getElementById('step-content').innerHTML = renderStep(currentStep, draftProfile)
      }
    },
    selectLevel(id) {
      draftProfile.experienceLevel = id
      document.querySelectorAll('.level-card').forEach(c => {
        c.classList.toggle('selected', c.getAttribute('onclick').includes(`'${id}'`))
      })
    },
    handleSkillKey(e) {
      if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault()
        const val = e.target.value.trim().replace(/,$/, '')
        if (val && !draftProfile.skills.includes(val)) {
          window.addSkillSuggestion(val)
        }
        e.target.value = ''
      }
    },
    toggleLocation(loc) {
      const prefs = draftProfile.locationPreferences || []
      if (prefs.includes(loc)) {
        draftProfile.locationPreferences = prefs.filter(p => p !== loc)
      } else {
        draftProfile.locationPreferences = [...prefs, loc]
      }
      document.querySelectorAll('.toggle-option').forEach(btn => {
        const txt = btn.textContent.trim()
        if (['Kenya','Remote','Worldwide'].includes(txt)) {
          btn.classList.toggle('selected', draftProfile.locationPreferences.includes(txt))
        }
      })
    },
    toggleNotif(enabled) {
      draftProfile.notificationsEnabled = enabled
      document.getElementById('notif-yes')?.classList.toggle('selected', enabled)
      document.getElementById('notif-no')?.classList.toggle('selected', !enabled)
    },
    finish() {
      saveStepData()
      currentStep = 4
      updateStepIndicator(currentStep)
      document.getElementById('step-content').innerHTML = renderStep(4, draftProfile)
    },
    launch() {
      draftProfile.onboardingComplete = true
      storage.set('user_profile', draftProfile)
      const overlay = document.getElementById('onboarding-overlay')
      if (overlay) {
        overlay.style.opacity = '0'
        overlay.style.transition = 'opacity 0.4s'
        setTimeout(() => overlay.remove(), 400)
      }
      onComplete(draftProfile)
    }
  }
}
