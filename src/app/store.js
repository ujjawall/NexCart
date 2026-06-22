import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../features/cart/CartSlice.js'
import wishlistReducer from '../features/wishlist/WishlistSlice.js'

function safeLoad(key, defaultValue) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : defaultValue
  } catch (e) {
    console.warn('Failed to read from localStorage', key, e)
    return defaultValue
  }
}

const preloadedState = {
  cart: { items: safeLoad('nexcart_cart', []) },
  wishlist: { items: safeLoad('nexcart_wishlist', []) },
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
  preloadedState,
})

// Persist cart and wishlist to localStorage on state changes
store.subscribe(() => {
  try {
    const state = store.getState()
    window.localStorage.setItem('nexcart_cart', JSON.stringify(state.cart.items))
    window.localStorage.setItem('nexcart_wishlist', JSON.stringify(state.wishlist.items))
  } catch (e) {
    console.warn('Failed to write to localStorage', e)
  }
})
