import { createSlice } from '@reduxjs/toolkit'

const saved = JSON.parse(localStorage.getItem('bakemart_cart') || '[]')

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: saved, coupon: null, discount: 0 },
  reducers: {
    addToCart: (state, action) => {
      const { product, weight, price, quantity = 1 } = action.payload
      const key = `${product._id}-${weight}`
      const existing = state.items.find(i => `${i.product._id}-${i.weight}` === key)
      if (existing) existing.quantity += quantity
      else state.items.push({ product, weight, price, quantity })
      localStorage.setItem('bakemart_cart', JSON.stringify(state.items))
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(i => `${i.product._id}-${i.weight}` !== action.payload)
      localStorage.setItem('bakemart_cart', JSON.stringify(state.items))
    },
    updateQuantity: (state, action) => {
      const { key, quantity } = action.payload
      const item = state.items.find(i => `${i.product._id}-${i.weight}` === key)
      if (item) item.quantity = quantity
      localStorage.setItem('bakemart_cart', JSON.stringify(state.items))
    },
    clearCart: (state) => {
      state.items = []; state.coupon = null; state.discount = 0
      localStorage.removeItem('bakemart_cart')
    },
    applyCoupon: (state, action) => {
      state.coupon   = action.payload.coupon
      state.discount = action.payload.discount
    },
    removeCoupon: (state) => { state.coupon = null; state.discount = 0 },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart, applyCoupon, removeCoupon } = cartSlice.actions
export const selectCartTotal   = s => s.cart.items.reduce((acc, i) => acc + i.price * i.quantity, 0)
export const selectCartCount   = s => s.cart.items.reduce((acc, i) => acc + i.quantity, 0)
export default cartSlice.reducer
