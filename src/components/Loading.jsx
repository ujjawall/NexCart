export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center p-8">
      <div className="flex flex-col items-center gap-3 text-slate-700">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900"></div>
        <p className="text-sm font-medium">Loading products...</p>
      </div>
    </div>
  )
}
