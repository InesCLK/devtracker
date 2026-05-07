import { createContext, useContext, useEffect, useMemo, useReducer, useRef } from 'react'
import { loadStateFromStorage, saveStateToStorage } from '../services/storage'
import { initialState, sessionReducer } from './sessionReducer'

const SessionContext = createContext(null)

export function SessionProvider({ children }) {
  const [{ state, storageCorrupted }, dispatch] = useReducer(
    (context, action) => ({
      ...context,
      state: sessionReducer(context.state, action),
    }),
    null,
    () => {
      const hasWindow = typeof window !== 'undefined'
      if (!hasWindow) {
        return { state: initialState, storageCorrupted: false }
      }

      const { state: restoredState, corrupted } = loadStateFromStorage()
      return { state: restoredState, storageCorrupted: corrupted }
    },
  )

  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    const interval = window.setInterval(() => {
      saveStateToStorage(stateRef.current)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    saveStateToStorage(state)
  }, [state])

  useEffect(() => {
    const handleBeforeUnload = () => {
      saveStateToStorage(stateRef.current)
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [])

  const value = useMemo(
    () => ({
      state,
      dispatch,
      storageCorrupted,
    }),
    [state, storageCorrupted],
  )

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSessionStore() {
  const context = useContext(SessionContext)

  if (!context) {
    throw new Error('useSessionStore must be used within a SessionProvider')
  }

  return context
}
