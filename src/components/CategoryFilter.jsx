export default function CategoryFilter({ category, onSelect }) {
  const categories = ['All Products', "men's clothing", "women's clothing", 'electronics', 'jewelery']

  return (
    <div className="rounded-3xl bg-white p-4 shadow-soft">
      <p className="text-sm font-semibold text-slate-700">Filter by category</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {categories.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
              category === option ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}
