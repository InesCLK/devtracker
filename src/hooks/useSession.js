import { useMemo } from 'react'
import { TRACKING_CATEGORIES, useSessionStore } from '../store'

export function useSession() {
  const { state, dispatch, storageCorrupted } = useSessionStore()

  const actions = useMemo(
    () => ({
      startSession: (category = state.activeCategory) =>
        dispatch({
          type: 'START_SESSION',
          payload: { category, now: new Date() },
        }),
      pauseSession: () =>
        dispatch({
          type: 'PAUSE_SESSION',
          payload: { now: new Date() },
        }),
      resumeSession: () =>
        dispatch({
          type: 'RESUME_SESSION',
          payload: { now: new Date() },
        }),
      stopSession: () =>
        dispatch({
          type: 'STOP_SESSION',
          payload: { now: new Date() },
        }),
      changeCategory: (category) =>
        dispatch({
          type: 'CHANGE_CATEGORY',
          payload: { category, now: new Date() },
        }),
      resetAll: () =>
        dispatch({
          type: 'RESET_ALL',
        }),
    }),
    [dispatch, state.activeCategory],
  )

  return {
    ...state,
    storageCorrupted,
    categories: TRACKING_CATEGORIES,
    ...actions,
  }
}
