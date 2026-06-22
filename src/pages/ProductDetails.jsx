import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useParams } from 'react-router-dom'
import { addItem } from '../features/cart/CartSlice.js'
import { addWishlist } from '../features/wishlist/WishlistSlice.js'
import { fetchProductById } from '../services/productApi.js'
import Navbar from '../components/Navbar.jsx'
import Loading from '../components/Loading.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Footer from '../components/Footer.jsx'

export default function ProductDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadProduct() {
      try {
        const data = await fetchProductById(id)
        setProduct(data)
      } catch (fetchError) {
        setError(fetchError.message)
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id])

  const handleAddToCart = () => {
    if (product) dispatch(addItem(product))
  }

  const handleAddToWishlist = () => {
    if (product) dispatch(addWishlist(product))
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {loading ? (
          <Loading />
        ) : error ? (
          <EmptyState title="Product not found" message={error} />
        ) : product ? (
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl bg-white p-8 shadow-soft">
              <img
                src={product.image}
                alt={product.title}
                className="mx-auto h-96 w-full max-w-xl object-contain"
              />
              <div className="mt-8 space-y-4">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <span className="text-xs uppercase tracking-[0.3em] text-slate-500">{product.category}</span>
                  <h1 className="mt-4 text-3xl font-semibold text-slate-900">{product.title}</h1>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{product.description}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-50 p-5">
                    <p className="text-sm text-slate-500">Rating</p>
                    <p className="mt-2 text-2xl font-semibold text-slate-900">{product.rating.rate} / 5</p>
                    <p className="text-sm text-slate-500">{product.rating.count} reviews</p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-5">
                    <p className="text-sm text-slate-500">Price</p>
                    <p className="mt-2 text-3xl font-semibold text-slate-900">${product.price.toFixed(2)}</p>
                    <p className="mt-3 text-sm text-slate-600">Free shipping and fast delivery available.</p>
                  </div>
                </div>
              </div>
            </div>
            <aside className="space-y-5">
              <div className="rounded-3xl bg-white p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Quick actions</p>
                <div className="mt-6 space-y-4">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full rounded-2xl bg-slate-900 px-5 py-4 text-sm font-semibold text-white transition hover:bg-slate-700"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={handleAddToWishlist}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
                  >
                    Add to Wishlist
                  </button>
                </div>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Product details</p>
                <ul className="mt-5 space-y-3 text-sm text-slate-600">
                  <li>
                    <span className="font-semibold text-slate-900">Category:</span> {product.category}
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900">Brand:</span> NexCart curated goods
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900">Availability:</span> In stock
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        ) : null}
      </main>
      <Footer />
    </div>
  )
}
