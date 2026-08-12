import { useState } from 'react'
import { Link, useLocation, Outlet, Navigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../../store/slices/authSlice'
import { FaTachometerAlt, FaBox, FaThLarge, FaUsers, FaShoppingBag, FaTicketAlt, FaChartBar, FaBars, FaTimes, FaSignOutAlt } from 'react-icons/fa'

const links = [
  { to: '/admin',           icon: FaTachometerAlt, label: 'Dashboard' },
  { to: '/admin/products',  icon: FaBox,           label: 'Products' },
  { to: '/admin/categories',icon: FaThLarge,       label: 'Categories' },
  { to: '/admin/orders',    icon: FaShoppingBag,   label: 'Orders' },
  { to: '/admin/users',     icon: FaUsers,         label: 'Users' },
  { to: '/admin/coupons',   icon: FaTicketAlt,     label: 'Coupons' },
  { to: '/admin/analytics', icon: FaChartBar,      label: 'Analytics' },
]

export default function AdminLayout() {
  const { user }   = useSelector(s => s.auth)
  const dispatch   = useDispatch()
  const location   = useLocation()
  const [open, setOpen] = useState(false)

  if (!user || !['admin','manager','employee'].includes(user.role)) return <Navigate to="/" />

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-gray-900 text-white z-50 transform transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-5 border-b border-gray-800">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🍞</span>
            <span className="font-display text-xl font-bold text-amber-400">BakeMart</span>
          </Link>
          <p className="text-xs text-gray-400 mt-1 capitalize">{user.role} Panel</p>
        </div>
        <nav className="p-4 space-y-1">
          {links.map(({ to, icon: Icon, label }) => {
            const active = location.pathname === to
            return (
              <Link key={to} to={to} onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${active ? 'bg-amber-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
                <Icon className="text-base" /> {label}
              </Link>
            )
          })}
        </nav>
        <div className="absolute bottom-5 left-0 right-0 px-4">
          <button onClick={() => dispatch(logout())} className="flex items-center gap-3 px-4 py-2.5 w-full text-gray-400 hover:bg-red-900/30 hover:text-red-400 rounded-xl text-sm transition-colors">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {open && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Main */}
      <div className="flex-1 lg:ml-64">
        {/* Top bar */}
        <header className="bg-white shadow-sm px-5 py-3 flex items-center justify-between sticky top-0 z-30">
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 hover:bg-gray-100 rounded-xl">
            {open ? <FaTimes /> : <FaBars />}
          </button>
          <div className="flex items-center gap-3 ml-auto">
            <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
              {user.name?.[0]?.toUpperCase()}
            </div>
            <span className="text-sm font-medium text-gray-700">{user.name}</span>
          </div>
        </header>
        <main className="p-5 lg:p-8"><Outlet /></main>
      </div>
    </div>
  )
}
