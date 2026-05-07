import { formatTime } from '../utils/formatTime'

function Dashboard({ categoryDurationsMs, sessionCount, isRunning }) {
  const totalSeconds = Math.floor(
    Object.values(categoryDurationsMs).reduce((sum, value) => sum + value, 0) / 1000,
  )

  const codingSeconds = Math.floor((categoryDurationsMs.coding ?? 0) / 1000)
  const productivity = totalSeconds ? Math.round((codingSeconds / totalSeconds) * 100) : 0

  return (
    <section className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="flex h-32 flex-col justify-between rounded-xl border border-[#4a4455] bg-[#28283d] p-4">
          <span className="text-xs text-[#ccc3d8]">Total today</span>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-semibold text-[#e2e0fc]">{formatTime(totalSeconds)}</span>
            <span className="text-xs font-bold text-[#d2bbff]">+12%</span>
          </div>
        </article>
        <article className="flex h-32 flex-col justify-between rounded-xl border border-[#4a4455] bg-[#28283d] p-4">
          <span className="text-xs text-[#ccc3d8]">Coding %</span>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-semibold text-[#e2e0fc]">{productivity}%</span>
            <span className="text-xs font-bold text-[#ffb784]">-2.1%</span>
          </div>
        </article>
        <article className="flex h-32 flex-col justify-between rounded-xl border border-[#4a4455] bg-[#28283d] p-4">
          <span className="text-xs text-[#ccc3d8]">Sessions</span>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-semibold text-[#e2e0fc]">{sessionCount}</span>
            <span className="text-xs text-[#ccc3d8]">Avg. 45m</span>
          </div>
        </article>
        <article className="flex h-32 flex-col justify-between rounded-xl border border-[#4a4455] bg-[#28283d] p-4">
          <span className="text-xs text-[#ccc3d8]">Status</span>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-semibold text-[#e2e0fc]">
              {isRunning ? 'Running' : 'Paused'}
            </span>
          </div>
        </article>
      </div>

      <div className="rounded-xl border border-[#4a4455] bg-[#1a1a2e] p-6">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-base font-semibold text-[#e2e0fc]">Weekly efficiency</h3>
          <span className="rounded bg-[#333348] px-3 py-1 text-[11px] font-bold text-[#ccc3d8]">
            WEEKLY
          </span>
        </div>
        <div className="flex h-48 items-end gap-3">
          {[75, 66, 100, 83, 40, 16, 24].map((value, index) => (
            <div key={value + index} className="flex flex-1 flex-col items-center gap-2">
              <div className="w-full rounded-t-sm bg-[#7c3aed]/20" style={{ height: `${value}%` }}>
                <div className="h-full w-full rounded-t-sm bg-[#7c3aed]" />
              </div>
              <span className="text-xs text-[#958da1]">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#4a4455] bg-[#1a1a2e] p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-[#e2e0fc]">Recent activity</h3>
          <button className="text-sm text-[#d2bbff] hover:underline">View all history</button>
        </div>
        <div className="divide-y divide-[#4a4455]/40">
          {[
            { title: 'Refactor auth middleware logic', project: 'Core Engine / Dev', time: '1h 12m' },
            { title: 'System Architecture Sync', project: 'Project Phoenix / Meet', time: '45m' },
            { title: 'Fix memory leak in worker thread', project: 'Stability Patch / Debug', time: '2h 35m' },
          ].map((item) => (
            <div key={item.title} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-[#e2e0fc]">{item.title}</p>
                <p className="text-xs text-[#ccc3d8]">{item.project}</p>
              </div>
              <p className="font-mono text-sm text-[#e2e0fc]">{item.time}</p>
            </div>
          ))}
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-[#e2e0fc]">Live session status</p>
              <p className="text-xs text-[#ccc3d8]">
                {isRunning ? 'Tracking in progress' : 'Session stopped'}
              </p>
            </div>
            <p className="font-mono text-sm text-[#d2bbff]">{sessionCount} sessions</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
