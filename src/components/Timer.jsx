function Timer({
  timerLabel,
  isRunning,
  hasSession,
  onStart,
  onPause,
  onResume,
  onStop,
  mode = 'bar',
}) {
  if (mode === 'page') {
    return (
      <section className="space-y-4">
        <header className="flex items-center justify-between">
          <div className="flex gap-1 rounded-xl border border-[#4a4455] bg-[#1e1e32] p-1">
            <button className="rounded-lg bg-[#333348] px-4 py-1.5 text-sm font-bold text-[#d2bbff]">
              Calendar
            </button>
            <button className="rounded-lg px-4 py-1.5 text-sm text-[#ccc3d8]">List view</button>
            <button className="rounded-lg px-4 py-1.5 text-sm text-[#ccc3d8]">Timesheet</button>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-base font-semibold text-[#e2e0fc]">Oct 23 - Oct 29, 2023</span>
            <button className="rounded-lg border border-[#4a4455] px-3 py-1.5 text-sm text-[#e2e0fc]">
              Today
            </button>
          </div>
        </header>

        <div className="overflow-hidden rounded-xl border border-[#4a4455] bg-[#1a1a2e]">
          <div className="grid grid-cols-8 border-b border-[#4a4455] bg-[#1e1e32]">
            <div className="border-r border-[#4a4455] p-3" />
            {['MON 23', 'TUE 24', 'WED 25', 'THU 26', 'FRI 27', 'SAT 28', 'SUN 29'].map((day, i) => (
              <div
                key={day}
                className={`p-3 text-center text-xs ${i === 2 ? 'bg-[#333348] text-[#d2bbff]' : 'text-[#ccc3d8]'}`}
              >
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-8">
            <div className="border-r border-[#4a4455] bg-[#0c0c1f] p-3 text-xs text-[#958da1]">
              09 AM
            </div>
            <div className="col-span-7 grid h-[420px] grid-cols-7 gap-1 p-2">
              <div className="rounded-xl border border-[#7c3aed] bg-[#7c3aed]/20 p-2 text-xs text-[#ede0ff]">
                Coding
              </div>
              <div className="rounded-xl border border-[#6f00be] bg-[#6f00be]/20 p-2 text-xs text-[#f0dbff]">
                Web
              </div>
              <div className="rounded-xl border-2 border-[#7c3aed] bg-[#7c3aed]/30 p-2 text-xs font-bold text-[#ede0ff]">
                {isRunning ? 'Active Coding' : 'Paused'}
              </div>
              <div className="rounded-xl border border-[#4a4455] bg-[#333348] p-2 text-xs text-[#ccc3d8]">
                Inactivity
              </div>
              <div className="rounded-xl border border-[#a15100] bg-[#a15100]/20 p-2 text-xs text-[#ffe0cd]">
                Communication
              </div>
              <div className="rounded-xl bg-[#0c0c1f]/60" />
              <div className="rounded-xl bg-[#0c0c1f]/60" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <article className="rounded-xl border border-[#4a4455] bg-[#1e1e32] p-4">
            <p className="text-xs text-[#ccc3d8]">Daily Total</p>
            <p className="mt-1 text-2xl font-semibold text-[#e2e0fc]">{timerLabel}</p>
          </article>
          <article className="rounded-xl border border-[#4a4455] bg-[#1e1e32] p-4">
            <p className="text-xs text-[#ccc3d8]">Projects Active</p>
            <p className="mt-1 text-2xl font-semibold text-[#e2e0fc]">4</p>
          </article>
          <article className="md:col-span-2 rounded-xl border border-[#4a4455] bg-[#1e1e32] p-4">
            <p className="text-xs text-[#ccc3d8]">Top Category</p>
            <p className="mt-1 text-lg font-semibold text-[#d2bbff]">Backend Dev</p>
          </article>
        </div>
      </section>
    )
  }

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-[#4a4455] bg-[#1e1e32] px-6">
      <div className="relative w-80">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#958da1]">
          search
        </span>
        <input
          type="text"
          placeholder="Search tasks, projects, or tags..."
          className="w-full rounded-xl border border-[#4a4455] bg-[#0c0c1f] py-1.5 pl-10 pr-3 text-sm text-[#e2e0fc] outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-[#4a4455] bg-[#0c0c1f] p-1">
          <div className="mr-1 flex items-center gap-2 border-r border-[#4a4455] px-3">
            <span className={`h-2 w-2 rounded-full ${isRunning ? 'bg-[#d2bbff]' : 'bg-[#958da1]'}`} />
            <span className="font-mono text-lg font-bold tracking-widest text-[#d2bbff]">
              {timerLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={onStop}
            disabled={!hasSession}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#93000a] text-[#ffdad6] disabled:opacity-40"
          >
            <span className="material-symbols-outlined">stop</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onStart}
          disabled={hasSession}
          className="rounded-lg bg-[#7c3aed] px-3 py-2 text-sm font-medium text-[#ede0ff] disabled:opacity-40"
        >
          Start
        </button>
        <button
          type="button"
          onClick={onPause}
          disabled={!isRunning}
          className="rounded-lg bg-[#a15100] px-3 py-2 text-sm font-medium text-[#ffe0cd] disabled:opacity-40"
        >
          Pause
        </button>
        <button
          type="button"
          onClick={onResume}
          disabled={!hasSession || isRunning}
          className="rounded-lg bg-[#6f00be] px-3 py-2 text-sm font-medium text-[#f0dbff] disabled:opacity-40"
        >
          Resume
        </button>
      </div>
    </header>
  )
}

export default Timer
