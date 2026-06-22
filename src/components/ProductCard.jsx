import { Link } from 'react-router-dom'

export default function ProductCard({ product, onAddToCart, onAddToWishlist }) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/product/${product.id}`} className="block">
        <div className="flex h-52 items-center justify-center overflow-hidden rounded-3xl bg-slate-100 p-4">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-auto object-contain transition duration-500 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
          <span>{product.category}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{product.rating.rate}★</span>
        </div>
        <Link to={`/product/${product.id}`} className="line-clamp-2 text-lg font-semibold text-slate-900 hover:text-slate-700">
          {product.title}
        </Link>
        <p className="min-h-[3rem] text-sm leading-6 text-slate-600 line-clamp-3">{product.description}</p>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Add to Cart
          </button>
          <button
            type="button"
            onClick={() => onAddToWishlist(product)}
            className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
          >
            Wishlist
          </button>
        </div>
      </div>
    </article>
  )
}
