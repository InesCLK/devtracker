const NAV_ITEMS = [
  { key: 'session', label: 'Session', icon: '▶' },
  { key: 'history', label: 'History', icon: '◷' },
  { key: 'settings', label: 'Settings', icon: '⚙' },
]

function Sidebar({ page, onChangePage }) {
  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-[#334155] bg-[#1E293B] px-5 py-6 lg:block">
      <h1 className="text-2xl font-semibold text-white">DevTracker</h1>
      <p className="mt-1 text-xs uppercase tracking-wider text-[#7C3AED]">Focus tracker</p>

      <nav className="mt-8 space-y-2">
        {NAV_ITEMS.map((item) => {
          const isActive = page === item.key
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onChangePage(item.key)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-all duration-200 ${
                isActive
                  ? 'bg-[#7C3AED]/20 text-violet-200'
                  : 'text-slate-300 hover:bg-slate-700/40 hover:text-white'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar
