import { v4 as uuidv4 } from 'uuid'

export const TRACKING_CATEGORIES = ['coding', 'web', 'communication', 'inactivity']

export const initialState = {
  isRunning: false,
  activeCategory: 'coding',
  currentSession: null,
  history: [],
}

function closeActiveEvent(events, now) {
  if (!events.length) {
    return events
  }

  const lastEvent = events[events.length - 1]
  if (lastEvent.end) {
    return events
  }

  return [
    ...events.slice(0, -1),
    {
      ...lastEvent,
      end: now,
    },
  ]
}

function getSafeCategory(category, fallback = 'coding') {
  return TRACKING_CATEGORIES.includes(category) ? category : fallback
}

export function sessionReducer(state, action) {
  const now = action.payload?.now ?? new Date()

  switch (action.type) {
    case 'START_SESSION': {
      if (state.currentSession) {
        return state
      }

      const category = getSafeCategory(action.payload?.category, state.activeCategory)

      return {
        ...state,
        isRunning: true,
        activeCategory: category,
        currentSession: {
          id: uuidv4(),
          startTime: now,
          endTime: null,
          events: [
            {
              category,
              start: now,
              end: null,
            },
          ],
        },
      }
    }

    case 'PAUSE_SESSION': {
      if (!state.currentSession || !state.isRunning) {
        return state
      }

      return {
        ...state,
        isRunning: false,
        currentSession: {
          ...state.currentSession,
          events: closeActiveEvent(state.currentSession.events, now),
        },
      }
    }

    case 'RESUME_SESSION': {
      if (!state.currentSession || state.isRunning) {
        return state
      }

      return {
        ...state,
        isRunning: true,
        currentSession: {
          ...state.currentSession,
          events: [
            ...state.currentSession.events,
            {
              category: state.activeCategory,
              start: now,
              end: null,
            },
          ],
        },
      }
    }

    case 'CHANGE_CATEGORY': {
      const category = getSafeCategory(action.payload?.category, state.activeCategory)

      if (!state.currentSession) {
        return {
          ...state,
          activeCategory: category,
        }
      }

      if (!state.isRunning || state.activeCategory === category) {
        return {
          ...state,
          activeCategory: category,
        }
      }

      return {
        ...state,
        activeCategory: category,
        currentSession: {
          ...state.currentSession,
          events: [
            ...closeActiveEvent(state.currentSession.events, now),
            {
              category,
              start: now,
              end: null,
            },
          ],
        },
      }
    }

    case 'STOP_SESSION': {
      if (!state.currentSession) {
        return state
      }

      const events = state.isRunning
        ? closeActiveEvent(state.currentSession.events, now)
        : state.currentSession.events

      const completedSession = {
        ...state.currentSession,
        endTime: now,
        events,
      }

      return {
        ...state,
        isRunning: false,
        currentSession: null,
        history: [...state.history, completedSession],
      }
    }

    case 'RESET_ALL': {
      return initialState
    }

    default:
      return state
  }
}
