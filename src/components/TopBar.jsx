function TopBar({ timerLabel, isRunning, hasSession, onStart, onPause, onResume, onStop }) {
  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#334155] bg-[#0F172A]/95 px-6 py-4 backdrop-blur">
      <div>
        <p className="text-xs uppercase tracking-wider text-slate-400">Global Timer</p>
        <p className="text-[48px] font-bold leading-none text-[#7C3AED]">{timerLabel}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onStart}
          disabled={hasSession}
          className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-40"
        >
          Start
        </button>
        <button
          type="button"
          onClick={onPause}
          disabled={!isRunning}
          className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:brightness-110 disabled:opacity-40"
        >
          Pause
        </button>
        <button
          type="button"
          onClick={onResume}
          disabled={!hasSession || isRunning}
          className="rounded-xl bg-[#7C3AED] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-40"
        >
          Resume
        </button>
        <button
          type="button"
          onClick={onStop}
          disabled={!hasSession}
          className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-40"
        >
          Stop
        </button>
      </div>
    </header>
  )
}

export default TopBar
