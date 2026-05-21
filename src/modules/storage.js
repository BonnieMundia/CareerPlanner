const PREFIX = 'personahire_'

export const storage = {
  get(key, fallback = null) {
    try {
      const val = localStorage.getItem(PREFIX + key)
      return val !== null ? JSON.parse(val) : fallback
    } catch {
      return fallback
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value))
      return true
    } catch {
      return false
    }
  },

  remove(key) {
    localStorage.removeItem(PREFIX + key)
  },

  clear() {
    Object.keys(localStorage)
      .filter(k => k.startsWith(PREFIX))
      .forEach(k => localStorage.removeItem(k))
  },

  // Cache with TTL
  setCache(key, data, ttlMs) {
    this.set(key, { data, expiresAt: Date.now() + ttlMs })
  },

  getCache(key) {
    const cached = this.get(key)
    if (!cached) return null
    if (Date.now() > cached.expiresAt) {
      this.remove(key)
      return null
    }
    return cached.data
  }
}
