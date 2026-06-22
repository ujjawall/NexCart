import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home.jsx'
import ProductDetails from '../pages/ProductDetails.jsx'
import CartPage from '../features/cart/CartPage.jsx'
import WishlistPage from '../features/wishlist/WishlistPage.jsx'
import Checkout from '../pages/Checkout.jsx'
import NotFound from '../pages/NotFound.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
