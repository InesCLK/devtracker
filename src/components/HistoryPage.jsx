import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatTime } from '../utils/formatTime'

function getSessionTotals(session) {
  return session.events.reduce(
    (acc, event) => {
      const start = new Date(event.start).getTime()
      const end = new Date(event.end).getTime()
      const duration = Number.isFinite(start) && Number.isFinite(end) && end > start ? end - start : 0
      acc[event.category] += duration
      return acc
    },
    { coding: 0, web: 0, communication: 0, inactivity: 0 },
  )
}

function HistoryPage({ history }) {
  const rows = [...history].reverse().map((session, index) => {
    const totals = getSessionTotals(session)
    return {
      name: `S${history.length - index}`,
      id: session.id,
      start: new Date(session.startTime).toLocaleString(),
      total: Math.floor(Object.values(totals).reduce((a, b) => a + b, 0) / 1000),
      coding: Math.floor(totals.coding / 1000),
      web: Math.floor(totals.web / 1000),
      communication: Math.floor(totals.communication / 1000),
      inactivity: Math.floor(totals.inactivity / 1000),
      eventsCount: session.events.length,
    }
  })

  return (
    <div className="space-y-5">
      <section className="rounded-xl bg-[#1E293B] p-4">
        <h2 className="text-sm font-semibold text-slate-200">Repartition par session</h2>
        <div className="mt-4 h-72">
          {rows.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rows}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" />
                <Tooltip
                  formatter={(value) => formatTime(value)}
                  contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #334155' }}
                />
                <Bar dataKey="coding" stackId="a" fill="#6366F1" />
                <Bar dataKey="web" stackId="a" fill="#10B981" />
                <Bar dataKey="communication" stackId="a" fill="#F59E0B" />
                <Bar dataKey="inactivity" stackId="a" fill="#94A3B8" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-slate-400">
              Aucune session enregistree.
            </div>
          )}
        </div>
      </section>

      <section className="rounded-xl bg-[#1E293B] p-4">
        <h2 className="text-sm font-semibold text-slate-200">Sessions passees</h2>
        <div className="mt-3 space-y-2">
          {rows.map((row) => (
            <article
              key={row.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0F172A] px-4 py-3"
            >
              <div>
                <p className="text-sm text-slate-200">{row.start}</p>
                <p className="text-xs text-slate-400">{row.eventsCount} events</p>
              </div>
              <p className="font-semibold text-white">{formatTime(row.total)}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HistoryPage
