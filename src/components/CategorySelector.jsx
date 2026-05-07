const CATEGORY_STYLES = {
  coding: { label: 'Coding', color: '#6366F1' },
  web: { label: 'Web', color: '#10B981' },
  communication: { label: 'Communication', color: '#F59E0B' },
  inactivity: { label: 'Inactivite', color: '#94A3B8' },
}

function CategorySelector({ categories, activeCategory, onSelectCategory }) {
  return (
    <section className="rounded-xl border border-slate-800 bg-[#1A1A2E] p-4">
      <h3 className="text-sm font-medium text-slate-300">Categorie active</h3>

      <div className="mt-3 grid grid-cols-2 gap-3">
        {categories.map((category) => {
          const config = CATEGORY_STYLES[category]
          const isActive = activeCategory === category

          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                isActive ? 'border-slate-200 text-white' : 'border-slate-700 text-slate-300'
              }`}
              style={{
                backgroundColor: isActive ? `${config.color}40` : '#111827',
              }}
            >
              {config.label}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default CategorySelector
