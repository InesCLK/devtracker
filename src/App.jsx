import { useEffect, useState } from 'react'
import { useSession } from './hooks/useSession'
import { useTimer } from './hooks/useTimer'
import { formatTime } from './utils/formatTime'
import Timer from './components/Timer'
import Dashboard from './components/Dashboard'
import Chart from './components/Chart'

const NAV_ITEMS = [
  { key: 'overview', label: 'Overview', icon: 'dashboard' },
  { key: 'timer', label: 'Timer', icon: 'timer' },
  { key: 'reports', label: 'Reports', icon: 'bar_chart' },
]

const DETECTABLE_CATEGORIES = ['coding', 'web', 'communication', 'inactivity']

function App() {
  const {
    isRunning,
    activeCategory,
    currentSession,
    history,
    storageCorrupted,
    startSession,
    pauseSession,
    resumeSession,
    stopSession,
    changeCategory,
  } = useSession()
  const { elapsedSeconds, categoryDurationsMs } = useTimer({ currentSession, isRunning })
  const [page, setPage] = useState('overview')
  const [feedbackMessage, setFeedbackMessage] = useState('Pret a suivre votre session.')
  const [autoDetectionActive, setAutoDetectionActive] = useState(false)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setFeedbackMessage('')
    }, 1800)

    return () => window.clearTimeout(timeout)
  }, [feedbackMessage])

  const handleStart = () => {
    startSession(activeCategory)
    setFeedbackMessage(`Session demarree en mode ${activeCategory}.`)
  }

  const handlePause = () => {
    pauseSession()
    setFeedbackMessage('Session en pause.')
  }

  const handleResume = () => {
    resumeSession()
    setFeedbackMessage(`Session reprise en mode ${activeCategory}.`)
  }

  const handleStop = () => {
    stopSession()
    setFeedbackMessage('Session arretee et ajoutee a l historique.')
  }

  useEffect(() => {
    if (!isRunning || !currentSession) {
      setAutoDetectionActive(false)
      return undefined
    }

    let isCancelled = false

    const detectCategory = async () => {
      try {
        const controller = new AbortController()
        const timeout = window.setTimeout(() => controller.abort(), 2500)
        const response = await fetch('http://localhost:8000/active-category', {
          signal: controller.signal,
        })
        window.clearTimeout(timeout)

        if (!response.ok) {
          throw new Error('Failed to fetch category')
        }

        const payload = await response.json()
        const category = String(payload?.category ?? '').toLowerCase()

        if (!DETECTABLE_CATEGORIES.includes(category)) {
          throw new Error('Invalid category')
        }

        if (!isCancelled) {
          changeCategory(category)
          setAutoDetectionActive(true)
        }
      } catch {
        if (!isCancelled) {
          setAutoDetectionActive(false)
        }
      }
    }

    detectCategory()
    const timer = window.setInterval(detectCategory, 5000)

    return () => {
      isCancelled = true
      window.clearInterval(timer)
    }
  }, [isRunning, currentSession, changeCategory])

  return (
    <main className="flex min-h-screen bg-[#111125] text-[#e2e0fc]">
      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-[#4a4455] bg-[#111125] px-5 py-6 lg:flex lg:flex-col">
        <h1 className="text-2xl font-black text-[#d2bbff]">DevTracker</h1>
        <p className="mt-1 text-xs text-[#ccc3d8]">Technical Workflow</p>
        <nav className="mt-8 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setPage(item.key)}
              className={`w-full px-4 py-2 text-left text-sm ${
                page === item.key
                  ? 'border-l-4 border-[#d2bbff] bg-[#333348] font-bold text-[#d2bbff]'
                  : 'text-[#ccc3d8] hover:bg-[#28283d]'
              }`}
            >
              <span className="material-symbols-outlined mr-2 align-middle text-[18px]">{item.icon}</span>
              <span className="align-middle">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="mt-auto border-t border-[#4a4455] pt-4">
          <button className="mb-3 w-full rounded-lg bg-[#7c3aed] py-2 text-sm font-medium text-[#ede0ff]">
            New Workspace
          </button>
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <div className="h-8 w-8 rounded-full bg-[#d2bbff]/30" />
            <div>
              <p className="text-xs font-medium text-[#e2e0fc]">Alex Rivera</p>
              <p className="text-[11px] text-[#ccc3d8]">Senior Architect</p>
            </div>
          </div>
        </div>
      </aside>

      <section className="w-full lg:ml-64">
        <Timer
          timerLabel={formatTime(elapsedSeconds)}
          isRunning={isRunning}
          hasSession={Boolean(currentSession)}
          onStart={handleStart}
          onPause={handlePause}
          onResume={handleResume}
          onStop={handleStop}
        />

        <div className="space-y-5 p-6">
          {feedbackMessage ? (
            <div className="animate-in fade-in rounded-lg border border-[#7C3AED]/40 bg-[#7C3AED]/10 px-4 py-3 text-sm text-violet-200 transition-all duration-300">
              {feedbackMessage}
            </div>
          ) : null}

          {storageCorrupted ? (
            <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
              Des donnees locales etaient corrompues et ont ete reinitialisees automatiquement.
            </div>
          ) : null}

          {isRunning ? (
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${
                autoDetectionActive
                  ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200'
                  : 'border-[#4a4455] bg-[#1e1e32] text-[#ccc3d8]'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-current" />
              {autoDetectionActive ? 'Auto-detected' : 'Manual mode'}
            </div>
          ) : null}

          {page === 'overview' ? (
            <>
              <Dashboard
                categoryDurationsMs={categoryDurationsMs}
                sessionCount={history.length}
                isRunning={isRunning}
              />
            </>
          ) : null}

          {page === 'timer' ? (
            <>
              <Timer
                mode="page"
                timerLabel={formatTime(elapsedSeconds)}
                isRunning={isRunning}
                hasSession={Boolean(currentSession)}
                onStart={handleStart}
                onPause={handlePause}
                onResume={handleResume}
                onStop={handleStop}
              />
            </>
          ) : null}

          {page === 'reports' ? <Chart categoryDurationsMs={categoryDurationsMs} /> : null}
        </div>
      </section>
    </main>
  )
}

export default App
