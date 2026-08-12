import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { login, clearError } from '../store/slices/authSlice'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'

const schema = z.object({
  email:    z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export default function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, user } = useSelector(s => s.auth)
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) })
  const [showPass, setShowPass] = useState(false)

  useEffect(() => { if (user) navigate('/') }, [user, navigate])
  useEffect(() => { if (error) { toast.error(error); dispatch(clearError()) } }, [error, dispatch])

  const onSubmit = async (data) => {
    const res = await dispatch(login(data))
    if (res.meta.requestStatus === 'fulfilled') toast.success('Welcome back! 🍞')
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', background: '#fffbf5',
    }}>
      {/* Left Panel — Image */}
      <div style={{
        flex: 1, display: 'none', position: 'relative', overflow: 'hidden',
      }} className="login-left">
        <img
          src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=900&q=80"
          alt="Bakery"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(146,64,14,0.85) 0%, rgba(217,119,6,0.7) 100%)',
        }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '48px', color: 'white' }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>💎</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 42, fontWeight: 800, lineHeight: 1.2, marginBottom: 16 }}>
            Diamond Cake Shop<br />Ahmedabad
          </h2>
          <p style={{ fontSize: 16, opacity: 0.85, lineHeight: 1.7 }}>
            Sign in to order fresh cakes, pastries & breads from Chamunda Char Rasta, Naroda Road.
          </p>
          <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
            {[['50+','Products'],['10k+','Happy Customers'],['100%','Fresh Daily']].map(([n,l]) => (
              <div key={l}>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 800 }}>{n}</div>
                <div style={{ fontSize: 12, opacity: 0.75, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '40px 24px',
      }}>
        <div style={{ width: '100%', maxWidth: 420 }}>

          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <div style={{
              width: 64, height: 64, background: 'linear-gradient(135deg,#d97706,#f59e0b)',
              borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 32, margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(217,119,6,0.3)'
            }}>💎</div>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 800, color: '#1a1a1a', marginBottom: 4 }}>
              Welcome Back
            </h1>
            <p style={{ color: '#6b7280', fontSize: 14 }}>Sign in to Diamond Cake Shop</p>
          </div>

          {/* Form Card */}
          <div style={{
            background: 'white', borderRadius: 24, padding: '36px 32px',
            boxShadow: '0 4px 40px rgba(0,0,0,0.08)', border: '1px solid #f3e8d0'
          }}>
            <form onSubmit={handleSubmit(onSubmit)}>

              {/* Email */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 7 }}>
                  Email Address
                </label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16, color: '#9ca3af' }}>✉️</span>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="you@example.com"
                    style={{
                      width: '100%', paddingLeft: 42, paddingRight: 14, paddingTop: 13, paddingBottom: 13,
                      borderRadius: 14, border: errors.email ? '2px solid #ef4444' : '2px solid #e5e7eb',
                      fontSize: 14, outline: 'none', background: '#fafafa',
                      transition: 'border-color 0.2s', boxSizing: 'border-box'
                    }}
                    onFocus={e => e.target.style.borderColor = '#d97706'}
                    onBlur={e => e.target.style.borderColor = errors.email ? '#ef4444' : '#e5e7eb'}
                  />
                </div>
                {errors.email && <p style={{ color: '#ef4444', fontSize: 12, marginTop: 5 }}>⚠ {errors.email.message}</p>}
              </div>

              {/* Password */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 7 }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16, color: '#9ca3af' }}>🔒</span>
                  <input
                    {...register('password')}
                    type={showPass ? 'text' : 'password'}
                    placeholder="Enter your password"
                    style={{
                      width: '100%', paddingLeft: 42, paddingRight: 44, paddingTop: 13, paddingBottom: 13,
                      borderRadius: 14, border: errors.password ? '2px solid #ef4444' : '2px solid #e5e7eb',
                      fontSize: 14, outline: 'none', background: '#fafafa', boxSizing: 'border-box'
                    }}
                    onFocus={e => e.target.style.borderColor = '#d97706'}
                    onBlur={e => e.target.style.borderColor = errors.password ? '#ef4444' : '#e5e7eb'}
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
                {errors.password && <p style={{ color: '#ef4444', fontSize: 12, marginTop: 5 }}>⚠ {errors.password.message}</p>}
              </div>

              {/* Remember + Forgot */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#6b7280', cursor: 'pointer' }}>
                  <input type="checkbox" style={{ accentColor: '#d97706', width: 16, height: 16 }} />
                  Remember me
                </label>
                <Link to="/forgot-password" style={{ fontSize: 13, color: '#d97706', fontWeight: 600, textDecoration: 'none' }}>
                  Forgot password?
                </Link>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%', padding: '14px', borderRadius: 14, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                  background: loading ? '#f3e8d0' : 'linear-gradient(135deg, #d97706, #f59e0b)',
                  color: 'white', fontSize: 15, fontWeight: 700,
                  boxShadow: '0 4px 16px rgba(217,119,6,0.35)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
                }}
              >
                {loading ? (
                  <>
                    <span style={{ width: 18, height: 18, border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
                    Signing in...
                  </>
                ) : '🔓 Sign In'}
              </button>
            </form>
          </div>

          {/* Sign up link */}
          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: '#6b7280' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#d97706', fontWeight: 700, textDecoration: 'none' }}>Create account →</Link>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (min-width: 900px) { .login-left { display: block !important; } }
      `}</style>
    </div>
  )
}
