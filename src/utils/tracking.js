// Minimal click/lead tracker using localStorage; can be replaced with analytics later.
// Only event names and non-personal metadata should be passed in.
const KEY = 'mmx-tracking'
const MAX_EVENTS = 50

export function track(eventName, payload = {}) {
  try {
    const prev = JSON.parse(localStorage.getItem(KEY) || '[]')
    prev.push({ event: eventName, at: new Date().toISOString(), ...payload })
    localStorage.setItem(KEY, JSON.stringify(prev.slice(-MAX_EVENTS)))
  } catch {
    // Storage unavailable (private mode, quota): tracking is best-effort only.
  }
}

export function getEvents() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}
