import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { register as registerUser, clearError } from '../store/slices/authSlice'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'

const schema = z.object({
  name:            z.string().min(2, 'Name must be at least 2 characters'),
  email:           z.string().email('Invalid email address'),
  phone:           z.string().optional(),
  password:        z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine(d => d.password === d.confirmPassword, {
  message: "Passwords don't match", path: ['confirmPassword']
})

function Field({ label, icon, error, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>{label}</label>
      <div style={{ position: 'relative' }}>
        <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', fontSize: 15, color: '#9ca3af', zIndex: 1 }}>{icon}</span>
        {children}
      </div>
      {error && <p style={{ color: '#ef4444', fontSize: 12, marginTop: 4 }}>⚠ {error}</p>}
    </div>
  )
}

const inputStyle = (hasError) => ({
  width: '100%', paddingLeft: 40, paddingRight: 14, paddingTop: 12, paddingBottom: 12,
  borderRadius: 12, border: `2px solid ${hasError ? '#ef4444' : '#e5e7eb'}`,
  fontSize: 14, outline: 'none', background: '#fafafa', boxSizing: 'border-box',
})

export default function RegisterPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, user } = useSelector(s => s.auth)
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) })
  const [showPass, setShowPass] = useState(false)

  useEffect(() => { if (user) navigate('/') }, [user, navigate])
  useEffect(() => { if (error) { toast.error(error); dispatch(clearError()) } }, [error, dispatch])

  const onSubmit = async (data) => {
    const { confirmPassword, ...rest } = data
    const res = await dispatch(registerUser(rest))
    if (res.meta.requestStatus === 'fulfilled') toast.success('Welcome to BakeMart! 🎉')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#fffbf5' }}>

      {/* Left panel */}
      <div style={{ flex: 1, display: 'none', position: 'relative', overflow: 'hidden' }} className="reg-left">
        <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=80"
          alt="Bakery" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(124,58,237,0.85) 0%,rgba(167,139,250,0.7) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 48, color: 'white' }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>🧁</div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 40, fontWeight: 800, lineHeight: 1.2, marginBottom: 16 }}>
            Join BakeMart<br />Family Today
          </h2>
          <p style={{ fontSize: 16, opacity: 0.85, lineHeight: 1.7 }}>
            Create an account and get exclusive access to deals, early access to new products and more.
          </p>
          <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {['🎁 Welcome offer — 15% off first order', '🚚 Free delivery on orders above ₹500', '⭐ Earn loyalty points on every order'].map(t => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, opacity: 0.9 }}>{t}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <div style={{ width: '100%', maxWidth: 440 }}>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{
              width: 64, height: 64, background: 'linear-gradient(135deg,#7c3aed,#a78bfa)',
              borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 32, margin: '0 auto 14px', boxShadow: '0 8px 24px rgba(124,58,237,0.3)'
            }}>🧁</div>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 30, fontWeight: 800, color: '#1a1a1a', marginBottom: 4 }}>Create Account</h1>
            <p style={{ color: '#6b7280', fontSize: 14 }}>Join BakeMart for exclusive offers & deals</p>
          </div>

          {/* Card */}
          <div style={{ background: 'white', borderRadius: 24, padding: '32px 28px', boxShadow: '0 4px 40px rgba(0,0,0,0.08)', border: '1px solid #f3e8d0' }}>
            <form onSubmit={handleSubmit(onSubmit)}>

              <Field label="Full Name" icon="👤" error={errors.name?.message}>
                <input {...register('name')} type="text" placeholder="Your full name"
                  style={inputStyle(!!errors.name)}
                  onFocus={e => e.target.style.borderColor = '#7c3aed'}
                  onBlur={e => e.target.style.borderColor = errors.name ? '#ef4444' : '#e5e7eb'} />
              </Field>

              <Field label="Email Address" icon="✉️" error={errors.email?.message}>
                <input {...register('email')} type="email" placeholder="you@example.com"
                  style={inputStyle(!!errors.email)}
                  onFocus={e => e.target.style.borderColor = '#7c3aed'}
                  onBlur={e => e.target.style.borderColor = errors.email ? '#ef4444' : '#e5e7eb'} />
              </Field>

              <Field label="Phone (Optional)" icon="📱" error={errors.phone?.message}>
                <input {...register('phone')} type="tel" placeholder="+91 98765 43210"
                  style={inputStyle(false)}
                  onFocus={e => e.target.style.borderColor = '#7c3aed'}
                  onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
              </Field>

              <Field label="Password" icon="🔒" error={errors.password?.message}>
                <input {...register('password')} type={showPass ? 'text' : 'password'} placeholder="Min 6 characters"
                  style={{ ...inputStyle(!!errors.password), paddingRight: 44 }}
                  onFocus={e => e.target.style.borderColor = '#7c3aed'}
                  onBlur={e => e.target.style.borderColor = errors.password ? '#ef4444' : '#e5e7eb'} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 15 }}>
                  {showPass ? '🙈' : '👁️'}
                </button>
              </Field>

              <Field label="Confirm Password" icon="🔐" error={errors.confirmPassword?.message}>
                <input {...register('confirmPassword')} type="password" placeholder="Repeat password"
                  style={inputStyle(!!errors.confirmPassword)}
                  onFocus={e => e.target.style.borderColor = '#7c3aed'}
                  onBlur={e => e.target.style.borderColor = errors.confirmPassword ? '#ef4444' : '#e5e7eb'} />
              </Field>

              <button type="submit" disabled={loading} style={{
                width: '100%', marginTop: 8, padding: 14, borderRadius: 14, border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                background: loading ? '#ede9fe' : 'linear-gradient(135deg,#7c3aed,#a78bfa)',
                color: 'white', fontSize: 15, fontWeight: 700,
                boxShadow: '0 4px 16px rgba(124,58,237,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
              }}>
                {loading ? (
                  <><span style={{ width: 18, height: 18, border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} /> Creating...</>
                ) : '✨ Create Account'}
              </button>
            </form>
          </div>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#6b7280' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#7c3aed', fontWeight: 700, textDecoration: 'none' }}>Sign in →</Link>
          </p>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } } @media (min-width: 900px) { .reg-left { display: block !important; } }`}</style>
    </div>
  )
}
