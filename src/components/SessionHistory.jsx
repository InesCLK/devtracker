import { formatTime } from '../utils/formatTime'

function SessionHistory({ history }) {
  const sessions = [...history].reverse().slice(0, 5)

  return (
    <section className="rounded-xl border border-slate-800 bg-[#1A1A2E] p-4">
      <h3 className="text-sm font-medium text-slate-300">Historique recent</h3>

      <div className="mt-3 space-y-2">
        {sessions.length === 0 ? (
          <p className="text-sm text-slate-500">Aucune session enregistree.</p>
        ) : (
          sessions.map((session) => {
            const start = new Date(session.startTime).toLocaleTimeString()
            const end = new Date(session.endTime).toLocaleTimeString()
            const durationSeconds = Math.max(
              0,
              Math.floor((new Date(session.endTime) - new Date(session.startTime)) / 1000),
            )

            return (
              <article
                key={session.id}
                className="flex items-center justify-between rounded-md border border-slate-700 bg-slate-900/60 px-3 py-2 transition-all duration-200 hover:border-[#7C3AED]/40 hover:bg-slate-900"
              >
                <div>
                  <p className="text-sm text-slate-200">
                    {start} - {end}
                  </p>
                  <p className="text-xs text-slate-400">{session.events.length} events</p>
                </div>
                <p className="text-sm font-medium text-slate-100">
                  {formatTime(durationSeconds)}
                </p>
              </article>
            )
          })
        )}
      </div>
    </section>
  )
}

export default SessionHistory
