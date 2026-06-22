import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Navbar() {
  const cartCount = useSelector((state) => state.cart.items.length)
  const wishlistCount = useSelector((state) => state.wishlist.items.length)

  return (
    <header className="bg-slate-900 text-slate-100 shadow-sm sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <NavLink to="/" className="text-2xl font-bold tracking-tight text-white">
          NexCart
        </NavLink>

        <nav className="flex items-center gap-2 text-sm font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-full px-4 py-2 transition ${
                isActive ? 'bg-slate-200 text-slate-900' : 'text-slate-200 hover:bg-slate-700 hover:text-white'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/wishlist"
            className={({ isActive }) =>
              `relative rounded-full px-4 py-2 transition ${
                isActive ? 'bg-slate-200 text-slate-900' : 'text-slate-200 hover:bg-slate-700 hover:text-white'
              }`
            }
          >
            Wishlist
            <span className="absolute -right-2 -top-1 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-rose-500 px-2 text-xs font-bold text-white">
              {wishlistCount}
            </span>
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative rounded-full px-4 py-2 transition ${
                isActive ? 'bg-slate-200 text-slate-900' : 'text-slate-200 hover:bg-slate-700 hover:text-white'
              }`
            }
          >
            Cart
            <span className="absolute -right-2 -top-1 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-amber-500 px-2 text-xs font-bold text-slate-950">
              {cartCount}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
