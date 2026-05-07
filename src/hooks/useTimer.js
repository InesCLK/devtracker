import { useEffect, useMemo, useState } from 'react'

function toTimestamp(value) {
  if (!value) {
    return null
  }

  if (value instanceof Date) {
    return value.getTime()
  }

  const parsed = new Date(value).getTime()
  return Number.isFinite(parsed) ? parsed : null
}

export function useTimer({ currentSession, isRunning }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!isRunning) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setNow(Date.now())
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isRunning])

  const categoryDurationsMs = useMemo(() => {
    if (!currentSession?.events?.length) {
      return {
        coding: 0,
        web: 0,
        communication: 0,
        inactivity: 0,
      }
    }

    return currentSession.events.reduce(
      (accumulator, event) => {
        const start = toTimestamp(event.start)
        const end = toTimestamp(event.end) ?? (isRunning ? now : start)

        if (!start || !end || end <= start) {
          return accumulator
        }

        const duration = end - start
        accumulator[event.category] = (accumulator[event.category] ?? 0) + duration
        return accumulator
      },
      {
        coding: 0,
        web: 0,
        communication: 0,
        inactivity: 0,
      },
    )
  }, [currentSession, isRunning, now])

  const elapsedMs = useMemo(
    () => Object.values(categoryDurationsMs).reduce((total, value) => total + value, 0),
    [categoryDurationsMs],
  )

  return {
    now,
    elapsedMs,
    elapsedSeconds: Math.floor(elapsedMs / 1000),
    categoryDurationsMs,
  }
}
