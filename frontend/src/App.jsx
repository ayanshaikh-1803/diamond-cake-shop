import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useSelector } from 'react-redux'
import Navbar    from './components/layout/Navbar'
import Footer    from './components/layout/Footer'
import CartDrawer from './components/cart/CartDrawer'

// Pages
import HomePage        from './pages/HomePage'
import LoginPage       from './pages/LoginPage'
import RegisterPage    from './pages/RegisterPage'
import ProductsPage    from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CheckoutPage    from './pages/CheckoutPage'
import OrdersPage      from './pages/OrdersPage'
import OrderDetailPage from './pages/OrderDetailPage'

// Admin
import AdminLayout         from './pages/admin/AdminLayout'
import DashboardPage       from './pages/admin/DashboardPage'
import AdminProductsPage   from './pages/admin/AdminProductsPage'
import AdminOrdersPage     from './pages/admin/AdminOrdersPage'
import AdminUsersPage      from './pages/admin/AdminUsersPage'
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage'
import AdminCouponsPage    from './pages/admin/AdminCouponsPage'

const PrivateRoute = ({ children }) => {
  const { user } = useSelector(s => s.auth)
  return user ? children : <Navigate to="/login" />
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ duration: 3000, style: { borderRadius: '12px', fontFamily: 'Inter, sans-serif' } }} />
      <CartDrawer />

      <Routes>
        {/* Public */}
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Main layout */}
        <Route path="/*" element={
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/"            element={<HomePage />} />
                <Route path="/products"    element={<ProductsPage />} />
                <Route path="/products/:id"element={<ProductDetailPage />} />
                <Route path="/checkout"    element={<PrivateRoute><CheckoutPage /></PrivateRoute>} />
                <Route path="/orders"      element={<PrivateRoute><OrdersPage /></PrivateRoute>} />
                <Route path="/orders/:id"  element={<PrivateRoute><OrderDetailPage /></PrivateRoute>} />
              </Routes>
            </main>
            <Footer />
          </div>
        } />

        {/* Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index             element={<DashboardPage />} />
          <Route path="products"   element={<AdminProductsPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="orders"     element={<AdminOrdersPage />} />
          <Route path="users"      element={<AdminUsersPage />} />
          <Route path="coupons"    element={<AdminCouponsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
