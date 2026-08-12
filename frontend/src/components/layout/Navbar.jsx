import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../store/slices/authSlice'
import { toggleCart, toggleDarkMode } from '../../store/slices/uiSlice'
import { selectCartCount } from '../../store/slices/cartSlice'

export default function Navbar() {
  const dispatch  = useDispatch()
  const navigate  = useNavigate()
  const location  = useLocation()
  const { user }  = useSelector(s => s.auth)
  const cartCount = useSelector(selectCartCount)
  const { darkMode } = useSelector(s => s.ui)
  const [userMenu, setUserMenu] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handler = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setUserMenu(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location])

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Shop' },
  ]

  const isActive = (to) => location.pathname === to

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 999,
      background: scrolled ? 'rgba(255,255,255,0.98)' : '#fff',
      boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : '0 1px 0 #f3e8d0',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s ease'
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>

          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{
              width: 40, height: 40, background: 'linear-gradient(135deg, #d97706, #f59e0b)',
              borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, boxShadow: '0 2px 8px rgba(217,119,6,0.3)'
            }}>💎</div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 800, color: '#92400e', letterSpacing: '-0.5px' }}>
              Diamond Cake Shop
            </span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="desktop-nav">
            {navLinks.map(l => (
              <Link key={l.to} to={l.to} style={{
                padding: '8px 16px', borderRadius: 10, fontSize: 14, fontWeight: 500, textDecoration: 'none',
                color: isActive(l.to) ? '#d97706' : '#4b5563',
                background: isActive(l.to) ? '#fef3c7' : 'transparent',
              }}
                onMouseEnter={e => { if (!isActive(l.to)) e.target.style.color = '#d97706' }}
                onMouseLeave={e => { if (!isActive(l.to)) e.target.style.color = '#4b5563' }}
              >{l.label}</Link>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>

            {/* Dark mode */}
            <button onClick={() => dispatch(toggleDarkMode())} style={{
              width: 38, height: 38, borderRadius: 10, border: '1px solid #f3e8d0',
              background: '#fffbf5', cursor: 'pointer', fontSize: 16,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              {darkMode ? '☀️' : '🌙'}
            </button>

            {/* Cart */}
            <button onClick={() => dispatch(toggleCart())} style={{
              width: 38, height: 38, borderRadius: 10, border: '1px solid #f3e8d0',
              background: '#fffbf5', cursor: 'pointer', position: 'relative',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16
            }}>
              🛒
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute', top: -6, right: -6, background: '#d97706',
                  color: 'white', borderRadius: '50%', width: 20, height: 20,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700, border: '2px solid white'
                }}>{cartCount}</span>
              )}
            </button>

            {/* User */}
            {user ? (
              <div style={{ position: 'relative' }} ref={menuRef}>
                <button onClick={() => setUserMenu(!userMenu)} style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px',
                  borderRadius: 12, border: '1px solid #f3e8d0', background: '#fffbf5',
                  cursor: 'pointer'
                }}>
                  <div style={{
                    width: 30, height: 30, background: 'linear-gradient(135deg,#d97706,#f59e0b)',
                    borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 700, fontSize: 13
                  }}>{user.name?.[0]?.toUpperCase()}</div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>{user.name?.split(' ')[0]}</span>
                  <span style={{ fontSize: 10, color: '#9ca3af' }}>▼</span>
                </button>
                {userMenu && (
                  <div style={{
                    position: 'absolute', right: 0, top: '110%', width: 200,
                    background: 'white', borderRadius: 16, boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
                    border: '1px solid #f3e8d0', padding: '8px 0', zIndex: 100
                  }}>
                    {[
                      { icon: '👤', label: 'My Profile',  to: '/profile' },
                      { icon: '📦', label: 'My Orders',   to: '/orders' },
                      ...(['admin','manager','employee'].includes(user.role) ? [{ icon: '⚙️', label: 'Admin Panel', to: '/admin' }] : []),
                    ].map(item => (
                      <Link key={item.to} to={item.to} onClick={() => setUserMenu(false)} style={{
                        display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px',
                        textDecoration: 'none', color: '#374151', fontSize: 14,
                      }}
                        onMouseEnter={e => e.currentTarget.style.background = '#fef9f0'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >{item.icon} {item.label}</Link>
                    ))}
                    <div style={{ height: 1, background: '#f3f4f6', margin: '4px 0' }} />
                    <button onClick={() => { dispatch(logout()); setUserMenu(false); navigate('/') }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px',
                        background: 'none', border: 'none', color: '#ef4444', fontSize: 14,
                        cursor: 'pointer', width: '100%'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#fef2f2'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >🚪 Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 8 }}>
                <Link to="/login" style={{
                  padding: '8px 18px', borderRadius: 10, fontSize: 13, fontWeight: 600,
                  border: '2px solid #d97706', color: '#d97706', textDecoration: 'none',
                  background: 'transparent'
                }}>Login</Link>
                <Link to="/register" style={{
                  padding: '8px 18px', borderRadius: 10, fontSize: 13, fontWeight: 600,
                  background: 'linear-gradient(135deg,#d97706,#f59e0b)', color: 'white',
                  textDecoration: 'none', boxShadow: '0 2px 8px rgba(217,119,6,0.3)'
                }}>Sign Up</Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button onClick={() => setMobileOpen(!mobileOpen)}
              style={{ display: 'none', width: 38, height: 38, borderRadius: 10, border: '1px solid #f3e8d0', background: '#fffbf5', cursor: 'pointer', fontSize: 18 }}
              className="mobile-menu-btn">
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div style={{ borderTop: '1px solid #f3e8d0', padding: '12px 0 16px' }}>
            {navLinks.map(l => (
              <Link key={l.to} to={l.to} style={{
                display: 'block', padding: '10px 16px', textDecoration: 'none', borderRadius: 10,
                color: isActive(l.to) ? '#d97706' : '#374151', fontWeight: 500, fontSize: 15,
                background: isActive(l.to) ? '#fef3c7' : 'transparent', margin: '2px 0'
              }}>{l.label}</Link>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
