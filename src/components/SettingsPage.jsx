import { useState } from 'react'

function SettingsPage() {
  const [sessionGoal, setSessionGoal] = useState(120)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [idleAlertMinutes, setIdleAlertMinutes] = useState(2)

  return (
    <div className="space-y-5">
      <section className="rounded-xl bg-[#1E293B] p-5">
        <h2 className="text-sm font-semibold text-slate-200">Objectif de session</h2>
        <p className="mt-1 text-sm text-slate-400">Definis un objectif de focus en minutes.</p>
        <div className="mt-3">
          <input
            type="number"
            min="15"
            step="15"
            value={sessionGoal}
            onChange={(event) => setSessionGoal(Number(event.target.value))}
            className="w-full rounded-xl border border-[#334155] bg-[#0F172A] px-3 py-2 text-slate-100 outline-none focus:border-[#7C3AED]"
          />
        </div>
      </section>

      <section className="rounded-xl bg-[#1E293B] p-5">
        <h2 className="text-sm font-semibold text-slate-200">Notifications</h2>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-[#0F172A] px-4 py-3">
          <span className="text-slate-200">Activer les notifications</span>
          <button
            type="button"
            onClick={() => setNotificationsEnabled((value) => !value)}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              notificationsEnabled ? 'bg-[#7C3AED] text-white' : 'bg-slate-700 text-slate-300'
            }`}
          >
            {notificationsEnabled ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="mt-3">
          <label className="text-sm text-slate-300" htmlFor="idle-minutes">
            Alerte inactivite (minutes)
          </label>
          <input
            id="idle-minutes"
            type="number"
            min="1"
            max="30"
            value={idleAlertMinutes}
            onChange={(event) => setIdleAlertMinutes(Number(event.target.value))}
            className="mt-2 w-full rounded-xl border border-[#334155] bg-[#0F172A] px-3 py-2 text-slate-100 outline-none focus:border-[#7C3AED]"
          />
        </div>
      </section>
    </div>
  )
}

export default SettingsPage
