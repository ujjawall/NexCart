export default function PriceFilter({ range, onSelect }) {
  const options = [
    { label: '$0 - $100', value: '0-100' },
    { label: '$100 - $500', value: '100-500' },
    { label: '$500 - $1000', value: '500-1000' },
    { label: 'All Prices', value: 'all' },
  ]

  return (
    <div className="rounded-3xl bg-white p-4 shadow-soft">
      <p className="text-sm font-semibold text-slate-700">Filter by price</p>
      <div className="mt-4 grid gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onSelect(option.value)}
            className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
              range === option.value ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
