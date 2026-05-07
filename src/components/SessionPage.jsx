import { formatTime } from '../utils/formatTime'
import Chart from './Chart'

const CATEGORY_META = {
  coding: { label: 'Coding', icon: '💻', color: '#6366F1' },
  web: { label: 'Web', icon: '🌐', color: '#10B981' },
  communication: { label: 'Communication', icon: '💬', color: '#F59E0B' },
  inactivity: { label: 'Inactivite', icon: '😴', color: '#94A3B8' },
}

function SessionPage({
  categories,
  activeCategory,
  categoryDurationsMs,
  historyCount,
  isRunning,
  onSelectCategory,
}) {
  const totalSeconds = Math.floor(
    Object.values(categoryDurationsMs).reduce((sum, value) => sum + value, 0) / 1000,
  )
  const codingSeconds = Math.floor((categoryDurationsMs.coding ?? 0) / 1000)
  const productivity = totalSeconds ? Math.round((codingSeconds / totalSeconds) * 100) : 0

  return (
    <div className="space-y-5">
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <article className="rounded-xl bg-[#1E293B] p-4">
          <p className="text-xs uppercase text-slate-400">Temps total</p>
          <p className="mt-2 text-2xl font-semibold text-white">{formatTime(totalSeconds)}</p>
        </article>
        <article className="rounded-xl bg-[#1E293B] p-4">
          <p className="text-xs uppercase text-slate-400">Focus coding</p>
          <p className="mt-2 text-2xl font-semibold text-white">{productivity}%</p>
        </article>
        <article className="rounded-xl bg-[#1E293B] p-4">
          <p className="text-xs uppercase text-slate-400">Sessions completees</p>
          <p className="mt-2 text-2xl font-semibold text-white">{historyCount}</p>
          <p className="mt-1 text-xs text-slate-400">{isRunning ? 'Session active' : 'A l arret'}</p>
        </article>
      </section>

      <section className="rounded-xl bg-[#1E293B] p-4">
        <h2 className="text-sm font-semibold text-slate-200">Categories</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-2">
          {categories.map((category) => {
            const meta = CATEGORY_META[category]
            const isActive = activeCategory === category
            const seconds = Math.floor((categoryDurationsMs[category] ?? 0) / 1000)
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                  isActive ? 'border-slate-100' : 'border-[#334155]'
                }`}
                style={{ backgroundColor: isActive ? `${meta.color}33` : '#0f172a' }}
              >
                <span className="flex items-center gap-2 text-slate-100">
                  <span>{meta.icon}</span>
                  <span>{meta.label}</span>
                </span>
                <span className="font-semibold text-white">{formatTime(seconds)}</span>
              </button>
            )
          })}
        </div>
      </section>

      <Chart categoryDurationsMs={categoryDurationsMs} />
    </div>
  )
}

export default SessionPage
