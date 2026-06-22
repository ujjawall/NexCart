import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addWishlist(state, action) {
      const existingItem = state.items.find((item) => item.id === action.payload.id)
      if (!existingItem) {
        state.items.push(action.payload)
      }
    },
    removeWishlist(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    clearWishlist(state) {
      state.items = []
    },
    setWishlist(state, action) {
      state.items = action.payload
    },
  },
})

export const { addWishlist, removeWishlist, clearWishlist, setWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
