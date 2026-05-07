import { TRACKING_CATEGORIES, initialState } from '../store/sessionReducer'

export const STORAGE_KEY = 'devtracker:state'

function isValidDate(value) {
  const date = new Date(value)
  return Number.isFinite(date.getTime())
}

function normalizeEvent(event) {
  if (!event || typeof event !== 'object') {
    return null
  }

  if (!TRACKING_CATEGORIES.includes(event.category)) {
    return null
  }

  if (!isValidDate(event.start)) {
    return null
  }

  if (event.end !== null && event.end !== undefined && !isValidDate(event.end)) {
    return null
  }

  return {
    category: event.category,
    start: new Date(event.start),
    end: event.end ? new Date(event.end) : null,
  }
}

function normalizeSession(session) {
  if (!session || typeof session !== 'object') {
    return null
  }

  if (typeof session.id !== 'string' || !isValidDate(session.startTime)) {
    return null
  }

  if (session.endTime !== null && session.endTime !== undefined && !isValidDate(session.endTime)) {
    return null
  }

  if (!Array.isArray(session.events)) {
    return null
  }

  const events = session.events.map(normalizeEvent).filter(Boolean)
  if (!events.length && session.events.length > 0) {
    return null
  }

  return {
    id: session.id,
    startTime: new Date(session.startTime),
    endTime: session.endTime ? new Date(session.endTime) : null,
    events,
  }
}

export function normalizePersistedState(rawState) {
  if (!rawState || typeof rawState !== 'object') {
    return null
  }

  const safeCategory = TRACKING_CATEGORIES.includes(rawState.activeCategory)
    ? rawState.activeCategory
    : initialState.activeCategory

  const history = Array.isArray(rawState.history)
    ? rawState.history.map(normalizeSession).filter(Boolean)
    : []

  const currentSession = normalizeSession(rawState.currentSession)

  return {
    isRunning: Boolean(rawState.isRunning && currentSession),
    activeCategory: safeCategory,
    currentSession,
    history,
  }
}

export function loadStateFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { state: initialState, corrupted: false }
    }

    const parsed = JSON.parse(raw)
    const normalized = normalizePersistedState(parsed)

    if (!normalized) {
      window.localStorage.removeItem(STORAGE_KEY)
      return { state: initialState, corrupted: true }
    }

    return { state: normalized, corrupted: false }
  } catch {
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore nested storage errors
    }
    return { state: initialState, corrupted: true }
  }
}

export function saveStateToStorage(state) {
  try {
    const payload = {
      ...state,
      savedAt: new Date().toISOString(),
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    return true
  } catch {
    return false
  }
}
