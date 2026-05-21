import { storage } from './storage.js'
import { generateId, timeAgo } from '../utils/helpers.js'

const ICONS = {
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20,6 9,17 4,12"/></svg>`,
  info:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  warn:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  error: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  bell:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>`
}

export function showToast(title, message = '', type = 'info', duration = 4000) {
  const container = document.getElementById('toast-container')
  if (!container) return

  const toast = document.createElement('div')
  toast.className = `toast ${type}`
  toast.innerHTML = `
    <div class="toast-icon">${ICONS[type === 'success' ? 'check' : type === 'error' ? 'error' : type === 'warning' ? 'warn' : 'info']}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      ${message ? `<div class="toast-message">${message}</div>` : ''}
    </div>
    <button class="toast-close" onclick="this.parentElement.remove()">${ICONS.close}</button>`

  container.appendChild(toast)

  saveAlert({ title, message, type })

  if (duration > 0) {
    setTimeout(() => {
      toast.classList.add('removing')
      setTimeout(() => toast.remove(), 300)
    }, duration)
  }
}

function saveAlert(alert) {
  const alerts = storage.get('alerts', [])
  alerts.unshift({ ...alert, id: generateId(), timestamp: new Date().toISOString() })
  storage.set('alerts', alerts.slice(0, 50))
  updateAlertBadge()
}

function updateAlertBadge() {
  const alerts = storage.get('alerts', [])
  const unread = alerts.filter(a => !a.read).length
  const badge = document.querySelector('.nav-badge[data-for="alerts"]')
  if (badge) {
    badge.textContent = unread
    badge.style.display = unread > 0 ? '' : 'none'
  }
}

export async function requestNotificationPermission() {
  if (!('Notification' in window)) return false
  if (Notification.permission === 'granted') return true
  const result = await Notification.requestPermission()
  return result === 'granted'
}

export function sendBrowserNotification(title, body, icon = '/favicon.svg') {
  if (!('Notification' in window) || Notification.permission !== 'granted') return
  try {
    new Notification(title, { body, icon })
  } catch { /* silently ignore */ }
}

export function notifyNewJobs(newJobs, profile) {
  if (!newJobs.length) return
  const highMatch = newJobs.filter(j => (j.matchScore || 0) >= 70)
  if (highMatch.length) {
    const best = highMatch[0]
    showToast(
      `${highMatch.length} new matching job${highMatch.length > 1 ? 's' : ''}`,
      `Best: ${best.title} at ${best.company}`,
      'info'
    )
    sendBrowserNotification(
      `${highMatch.length} new job${highMatch.length > 1 ? 's' : ''} match your profile`,
      `Top pick: ${best.title} at ${best.company}`
    )
  }
}

export function renderAlertsPage() {
  const alerts = storage.get('alerts', [])
  alerts.forEach(a => { a.read = true })
  storage.set('alerts', alerts)
  updateAlertBadge()

  if (!alerts.length) {
    return `<div class="empty-state">
      ${ICONS.bell}
      <h3>No alerts yet</h3>
      <p>New job matches and activity will appear here.</p>
    </div>`
  }

  return `<div class="alerts-list">
    ${alerts.map(a => `
      <div class="alert-item">
        <div class="alert-item-dot ${a.type === 'success' ? 'green' : a.type === 'warning' ? 'orange' : 'blue'}"></div>
        <div class="alert-item-body">
          <div class="alert-item-title">${a.title}</div>
          ${a.message ? `<div style="font-size:var(--text-xs);color:var(--text-secondary);margin-top:2px">${a.message}</div>` : ''}
          <div class="alert-item-time">${timeAgo(a.timestamp)}</div>
        </div>
      </div>`).join('')}
  </div>`
}

export { updateAlertBadge }
