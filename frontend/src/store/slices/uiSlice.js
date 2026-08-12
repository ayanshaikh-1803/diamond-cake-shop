import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    darkMode:       localStorage.getItem('bakemart_dark') === 'true',
    cartOpen:       false,
    mobileMenuOpen: false,
    searchQuery:    '',
  },
  reducers: {
    toggleDarkMode: s => {
      s.darkMode = !s.darkMode
      localStorage.setItem('bakemart_dark', s.darkMode)
      document.documentElement.classList.toggle('dark', s.darkMode)
    },
    toggleCart:       s => { s.cartOpen = !s.cartOpen },
    closeCart:        s => { s.cartOpen = false },
    toggleMobileMenu: s => { s.mobileMenuOpen = !s.mobileMenuOpen },
    closeMobileMenu:  s => { s.mobileMenuOpen = false },
    setSearchQuery:   (s, a) => { s.searchQuery = a.payload },
  },
})
export const { toggleDarkMode, toggleCart, closeCart, toggleMobileMenu, closeMobileMenu, setSearchQuery } = uiSlice.actions
export default uiSlice.reducer
