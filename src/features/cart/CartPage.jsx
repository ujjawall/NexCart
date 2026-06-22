import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import {
  decrementQuantity,
  incrementQuantity,
  removeItem,
  clearCart,
  setCart,
} from './CartSlice.js'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import EmptyState from '../../components/EmptyState.jsx'

export default function CartPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cartItems = useSelector((state) => state.cart.items)
  const [storedCart, setStoredCart] = useLocalStorage('nexcart_cart', [])

  useEffect(() => {
    if (storedCart.length) {
      dispatch(setCart(storedCart))
    }
  }, [dispatch, storedCart])

  useEffect(() => {
    setStoredCart(cartItems)
  }, [cartItems, setStoredCart])

  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems],
  )

  const handleCheckout = () => {
    navigate('/checkout')
  }

  if (cartItems.length === 0) {
    return <EmptyState title="Your cart is empty" message="Add products from the shop to see them here." />
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6">
        <div className="rounded-3xl bg-white p-6 shadow-soft">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-slate-900">Your cart</h1>
              <p className="mt-2 text-sm text-slate-500">Review items, change quantities, or continue to checkout.</p>
            </div>
            <button
              type="button"
              onClick={() => dispatch(clearCart())}
              className="rounded-2xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-600"
            >
              Clear Cart
            </button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
          <div className="space-y-4">
            {cartItems.map((item) => (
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
                  <div className="flex flex-col items-start gap-3">
                    <div className="flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-2">
                      <button
                        type="button"
                        onClick={() => dispatch(decrementQuantity(item.id))}
                        className="rounded-full bg-slate-200 px-3 py-1 text-sm font-semibold text-slate-700 transition hover:bg-slate-300"
                      >
                        -
                      </button>
                      <span className="min-w-[2rem] text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => dispatch(incrementQuantity(item.id))}
                        className="rounded-full bg-slate-200 px-3 py-1 text-sm font-semibold text-slate-700 transition hover:bg-slate-300"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(removeItem(item.id))}
                      className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="rounded-3xl bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-slate-900">Order summary</h2>
            <div className="mt-6 space-y-4 rounded-3xl bg-slate-50 p-5">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Items total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-xl font-semibold text-slate-900">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="mt-6 w-full rounded-2xl bg-slate-900 px-5 py-4 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Proceed to Checkout
            </button>
          </aside>
        </div>
      </div>
    </div>
  )
}
