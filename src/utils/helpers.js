export function timeAgo(dateStr) {
  if (!dateStr) return 'Unknown date'
  const date = new Date(dateStr)
  if (isNaN(date)) return 'Unknown date'
  const now = new Date()
  const diff = now - date
  const mins  = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days  = Math.floor(diff / 86400000)
  const weeks = Math.floor(days / 7)
  if (mins < 1)   return 'Just now'
  if (mins < 60)  return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7)   return `${days}d ago`
  if (weeks < 4)  return `${weeks}w ago`
  return date.toLocaleDateString('en-KE', { month: 'short', day: 'numeric' })
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (isNaN(date)) return ''
  return date.toLocaleDateString('en-KE', { year: 'numeric', month: 'short', day: 'numeric' })
}

export function truncate(str, maxLen = 120) {
  if (!str || str.length <= maxLen) return str || ''
  return str.slice(0, maxLen).trimEnd() + '…'
}

export function hashString(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash |= 0
  }
  return Math.abs(hash).toString(36)
}

export function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export function getGreeting(name) {
  const hour = new Date().getHours()
  if (hour < 5)  return `Good night, ${name}`
  if (hour < 12) return `Good morning, ${name}`
  if (hour < 17) return `Good afternoon, ${name}`
  if (hour < 21) return `Good evening, ${name}`
  return `Good night, ${name}`
}

export function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

export function fuzzyMatch(a, b) {
  a = a.toLowerCase().trim()
  b = b.toLowerCase().trim()
  if (a === b) return 1
  if (a.includes(b) || b.includes(a)) return 0.8
  const aWords = a.split(/\s+/)
  const bWords = b.split(/\s+/)
  const overlap = aWords.filter(w => bWords.some(bw => bw.includes(w) || w.includes(bw)))
  return overlap.length / Math.max(aWords.length, bWords.length)
}

export function debounce(fn, delay) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export function safeGet(obj, path, fallback = null) {
  return path.split('.').reduce((cur, key) => (cur && cur[key] !== undefined ? cur[key] : fallback), obj)
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function stripHtml(html) {
  const tmp = document.createElement('div')
  tmp.innerHTML = html
  return tmp.textContent || tmp.innerText || ''
}

export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}
