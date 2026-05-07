function Members() {
  const members = [
    { name: 'Marcus Dev', email: 'marcus@devtracker.io', rate: '$85.00/hr', cost: '$12,400.00', hours: '146.5h', rights: 'Workspace Admin', teams: 'Engineering, Mobile' },
    { name: 'Sarah Chen', email: 's.chen@devtracker.io', rate: '$72.00/hr', cost: '$10,512.00', hours: '160.0h', rights: 'Team Manager', teams: 'Frontend' },
    { name: 'Alex Rivera', email: 'alex.r@devtracker.io', rate: '$65.00/hr', cost: '$9,230.00', hours: '142.0h', rights: 'Regular User', teams: 'Backend, DevOps' },
  ]

  return (
    <section className="space-y-4 rounded-xl border border-[#4a4455] bg-[#1e1e32] p-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#e2e0fc]">Members</h2>
          <p className="text-sm text-[#ccc3d8]">Manage your technical team and workspace permissions.</p>
        </div>
        <button className="rounded-xl bg-[#7c3aed] px-4 py-2 text-sm font-medium text-[#ede0ff]">
          Invite members
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#4a4455]">
        <table className="w-full border-collapse text-left">
          <thead className="bg-[#28283d] text-xs uppercase tracking-wider text-[#ccc3d8]">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Rate</th>
              <th className="px-4 py-3">Cost</th>
              <th className="px-4 py-3">Work Hours</th>
              <th className="px-4 py-3">Access Rights</th>
              <th className="px-4 py-3">Teams</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#4a4455]">
            {members.map((member) => (
              <tr key={member.email} className="bg-[#1e1e32]">
                <td className="px-4 py-3">
                  <p className="text-sm font-semibold text-[#e2e0fc]">{member.name}</p>
                  <p className="text-xs text-[#ccc3d8]">{member.email}</p>
                </td>
                <td className="px-4 py-3 font-mono text-sm text-[#e2e0fc]">{member.rate}</td>
                <td className="px-4 py-3 font-mono text-sm text-[#e2e0fc]">{member.cost}</td>
                <td className="px-4 py-3 font-mono text-sm text-[#e2e0fc]">{member.hours}</td>
                <td className="px-4 py-3">
                  <span className="rounded-lg border border-[#4a4455] bg-[#333348] px-2 py-1 text-xs text-[#ccc3d8]">
                    {member.rights}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-[#ccc3d8]">{member.teams}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default Members
