export default function SearchBar({ query, onChange }) {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-soft">
      <label htmlFor="product-search" className="text-sm font-semibold text-slate-700">
        Search products
      </label>
      <input
        id="product-search"
        type="search"
        value={query}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title, category, or description"
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
      />
    </div>
  )
}
