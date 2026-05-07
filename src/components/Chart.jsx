import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { formatTime } from '../utils/formatTime'

const CATEGORY_META = {
  coding: { label: 'Coding', color: '#6366F1' },
  web: { label: 'Web', color: '#10B981' },
  communication: { label: 'Communication', color: '#F59E0B' },
  inactivity: { label: 'Inactivite', color: '#94A3B8' },
}

function Chart({ categoryDurationsMs }) {
  const chartData = Object.entries(categoryDurationsMs).map(([category, durationMs]) => ({
    name: CATEGORY_META[category]?.label ?? category,
    key: category,
    value: Math.floor(durationMs / 1000),
    color: CATEGORY_META[category]?.color ?? '#7C3AED',
  }))

  const hasData = chartData.some((item) => item.value > 0)

  const total = chartData.reduce((sum, item) => sum + item.value, 0)
  const codingValue = chartData.find((item) => item.key === 'coding')?.value ?? 0
  const codingRate = total ? Math.round((codingValue / total) * 100) : 0

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between rounded-xl border border-[#4a4455] bg-[#1e1e32] px-4 py-3">
        <div>
          <h2 className="text-xl font-semibold text-[#e2e0fc]">Reports</h2>
          <p className="text-sm text-[#ccc3d8]">
            Analyze your technical efficiency and time distribution.
          </p>
        </div>
        <div className="rounded-lg border border-[#4a4455] bg-[#28283d] px-3 py-2 text-sm text-[#e2e0fc]">
          Mar 11 - Mar 17
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-xl border border-[#4a4455] bg-[#1e1e32] p-4">
          <p className="text-xs uppercase tracking-wider text-[#ccc3d8]">Total Tracked</p>
          <p className="mt-2 text-2xl font-semibold text-[#e2e0fc]">{formatTime(total)}</p>
        </article>
        <article className="rounded-xl border border-[#4a4455] bg-[#1e1e32] p-4">
          <p className="text-xs uppercase tracking-wider text-[#ccc3d8]">Coding %</p>
          <p className="mt-2 text-2xl font-semibold text-[#ddb7ff]">{codingRate}%</p>
        </article>
        <article className="rounded-xl border border-[#4a4455] bg-[#1e1e32] p-4">
          <p className="text-xs uppercase tracking-wider text-[#ccc3d8]">Avg. Session</p>
          <p className="mt-2 text-2xl font-semibold text-[#e2e0fc]">1h 15m</p>
        </article>
        <article className="rounded-xl border border-[#4a4455] bg-[#1e1e32] p-4">
          <p className="text-xs uppercase tracking-wider text-[#ccc3d8]">Sessions</p>
          <p className="mt-2 text-2xl font-semibold text-[#e2e0fc]">32</p>
        </article>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <section className="rounded-xl border border-[#4a4455] bg-[#1e1e32] p-4">
          <h3 className="mb-4 text-sm font-semibold text-[#e2e0fc]">Category Distribution</h3>
          <div className="h-64">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                    innerRadius={62}
                    outerRadius={94}
                paddingAngle={2}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.key} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                    formatter={(value) => formatTime(value)}
                contentStyle={{
                      backgroundColor: '#0c0c1f',
                      border: '1px solid #4a4455',
                  borderRadius: '8px',
                }}
                    labelStyle={{ color: '#e2e0fc' }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
                <div className="flex h-full items-center justify-center text-sm text-[#958da1]">
            Aucune donnee de tracking pour le moment.
          </div>
        )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        {chartData.map((item) => (
              <div key={item.key} className="flex items-center gap-2 text-[#ccc3d8]">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            <span>{item.name}</span>
          </div>
        ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#4a4455] bg-[#1e1e32] p-4">
          <h3 className="mb-4 text-sm font-semibold text-[#e2e0fc]">Breakdown</h3>
          <div className="space-y-3">
            {chartData.map((item) => {
              const rate = total ? ((item.value / total) * 100).toFixed(1) : '0.0'
              return (
                <div
                  key={item.key}
                  className="flex items-center justify-between rounded-lg border border-[#4a4455]/50 bg-[#1a1a2e] p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-1 rounded-full" style={{ backgroundColor: item.color }} />
                    <div>
                      <p className="text-sm font-semibold text-[#e2e0fc]">{item.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-[#e2e0fc]">{formatTime(item.value)}</p>
                    <p className="text-xs text-[#ccc3d8]">{rate}%</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>

      <div className="rounded-xl border border-[#4a4455] bg-[#28283d] p-4">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#e2e0fc]">Project Efficiency</h3>
          <button className="text-sm text-[#d2bbff] hover:underline">View all projects</button>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { name: 'Skyline E-commerce', value: '8h 12m', width: '85%', color: '#7c3aed' },
            { name: 'Mobile App CI/CD', value: '5h 45m', width: '60%', color: '#6f00be' },
            { name: 'Internal API Revamp', value: '3h 20m', width: '35%', color: '#a15100' },
          ].map((item) => (
            <div key={item.name}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="text-[#ccc3d8]">{item.name}</span>
                <span className="text-[#e2e0fc]">{item.value}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1e1e32]">
                <div className="h-full rounded-full" style={{ width: item.width, backgroundColor: item.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Chart
