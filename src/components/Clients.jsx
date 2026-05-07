function Clients() {
  const rows = [
    { id: 'NS', name: 'Nexus Systems', subtitle: 'B2B SaaS Infrastructure', projects: '4 Projects', time: '142:45:12', color: '#7c3aed' },
    { id: 'AL', name: 'Aether Labs', subtitle: 'Blockchain Development', projects: '12 Projects', time: '894:12:00', color: '#ffb784' },
    { id: 'VV', name: 'Velo Ventures', subtitle: 'Venture Capital & Portfolio', projects: '2 Projects', time: '24:30:00', color: '#ddb7ff' },
    { id: 'QR', name: 'Quantum Robotics', subtitle: 'Automated Manufacturing', projects: '7 Projects', time: '312:05:44', color: '#ffb4ab' },
  ]

  return (
    <section className="space-y-4 rounded-xl border border-[#4a4455] bg-[#1e1e32] p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#e2e0fc]">Clients</h2>
          <p className="text-sm text-[#ccc3d8]">Manage your active and archived business partnerships.</p>
        </div>
        <button className="rounded-xl bg-[#7c3aed] px-4 py-2 text-sm font-medium text-[#ede0ff]">
          + New client
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#4a4455]">
        <div className="grid grid-cols-12 gap-3 bg-[#28283d] px-4 py-3 text-xs uppercase tracking-wider text-[#ccc3d8]">
          <div className="col-span-5">Client Name</div>
          <div className="col-span-3">Projects</div>
          <div className="col-span-3">Total Tracked Time</div>
          <div className="col-span-1" />
        </div>
        {rows.map((row) => (
          <div
            key={row.id}
            className="grid grid-cols-12 items-center gap-3 border-t border-[#4a4455] bg-[#1e1e32] px-4 py-3"
          >
            <div className="col-span-5 flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-bold"
                style={{ borderColor: `${row.color}66`, backgroundColor: `${row.color}33`, color: row.color }}
              >
                {row.id}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#e2e0fc]">{row.name}</p>
                <p className="text-xs text-[#ccc3d8]">{row.subtitle}</p>
              </div>
            </div>
            <div className="col-span-3">
              <span className="rounded-full border border-[#4a4455] bg-[#333348] px-3 py-1 text-xs text-[#e2e0fc]">
                {row.projects}
              </span>
            </div>
            <div className="col-span-3 font-mono text-sm font-semibold text-[#e2e0fc]">{row.time}</div>
            <div className="col-span-1 text-right text-[#958da1]">
              <span className="material-symbols-outlined">more_vert</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Clients
