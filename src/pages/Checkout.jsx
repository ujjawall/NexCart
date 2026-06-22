import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { clearCart, setCart } from '../features/cart/CartSlice.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import Navbar from '../components/Navbar.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Footer from '../components/Footer.jsx'

export default function Checkout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [storedCart, setStoredCart] = useLocalStorage('nexcart_cart', [])
  const cartItems = useSelector((state) => state.cart.items)
  const [orderPlaced, setOrderPlaced] = useState(false)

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

  const handlePlaceOrder = () => {
    setOrderPlaced(true)
    dispatch(clearCart())
    setStoredCart([])
    setTimeout(() => {
      navigate('/')
    }, 1400)
  }

  if (cartItems.length === 0 && !orderPlaced) {
    return <EmptyState title="No items to checkout" message="Add products to your cart before placing an order." />
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-3xl bg-white p-8 shadow-soft">
            <h1 className="text-3xl font-semibold text-slate-900">Checkout</h1>
            <p className="mt-3 text-sm text-slate-500">
              Fill in your order summary and place your purchase with a single click.
            </p>

            {orderPlaced ? (
              <div className="mt-10 rounded-3xl bg-emerald-50 p-8 text-emerald-900 shadow-soft">
                <h2 className="text-2xl font-semibold">Order confirmed</h2>
                <p className="mt-3 text-sm leading-6 text-emerald-800">
                  Thanks for shopping with NexCart. Your order is being processed and you will be redirected home shortly.
                </p>
              </div>
            ) : (
              <div className="mt-8 space-y-6">
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Shipping information</p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className="space-y-2 text-sm text-slate-600">
                      <span>Name</span>
                      <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-900" placeholder="Jane Doe" />
                    </label>
                    <label className="space-y-2 text-sm text-slate-600">
                      <span>Email</span>
                      <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-900" placeholder="jane@example.com" />
                    </label>
                    <label className="space-y-2 text-sm text-slate-600 sm:col-span-2">
                      <span>Address</span>
                      <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-900" placeholder="123 Market Street" />
                    </label>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="w-full rounded-2xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Place Order
                </button>
              </div>
            )}
          </section>

          <aside className="rounded-3xl bg-white p-8 shadow-soft">
            <h2 className="text-2xl font-semibold text-slate-900">Order summary</h2>
            <div className="mt-6 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 rounded-3xl bg-slate-50 p-4">
                  <img src={item.image} alt={item.title} className="h-20 w-20 rounded-3xl object-contain" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.quantity} x ${item.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-3xl bg-slate-50 p-5">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Estimated total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="mt-4 text-xs text-slate-500">
                Your order total includes items only. Shipping is calculated at checkout.
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  )
}
