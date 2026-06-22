import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { addItem } from '../cart/CartSlice.js'
import { removeWishlist, setWishlist } from './WishlistSlice.js'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import EmptyState from '../../components/EmptyState.jsx'

export default function WishlistPage() {
  const dispatch = useDispatch()
  const wishlistItems = useSelector((state) => state.wishlist.items)
  const [storedWishlist, setStoredWishlist] = useLocalStorage('nexcart_wishlist', [])

  useEffect(() => {
    if (storedWishlist.length) {
      dispatch(setWishlist(storedWishlist))
    }
  }, [dispatch, storedWishlist])

  useEffect(() => {
    setStoredWishlist(wishlistItems)
  }, [wishlistItems, setStoredWishlist])

  const handleMoveToCart = (item) => {
    dispatch(addItem(item))
    dispatch(removeWishlist(item.id))
  }

  if (wishlistItems.length === 0) {
    return <EmptyState title="Wishlist is empty" message="Add favorites to save for later." />
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-white p-6 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Your wishlist</h1>
            <p className="mt-2 text-sm text-slate-500">Keep track of the products you'd love to buy later.</p>
          </div>
          <Link
            to="/"
            className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Continue shopping
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {wishlistItems.map((item) => (
          <div key={item.id} className="rounded-3xl bg-white p-5 shadow-soft">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <img src={item.image} alt={item.title} className="h-28 w-28 rounded-3xl object-contain bg-slate-100 p-3" />
              <div className="flex-1">
                <Link to={`/product/${item.id}`} className="text-lg font-semibold text-slate-900 hover:text-slate-700">
                  {item.title}
                </Link>
                <p className="mt-2 text-sm text-slate-500 line-clamp-2">{item.description}</p>
                <p className="mt-3 text-base font-semibold text-slate-900">${item.price.toFixed(2)}</p>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => handleMoveToCart(item)}
                className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Move to Cart
              </button>
              <button
                type="button"
                onClick={() => dispatch(removeWishlist(item.id))}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
