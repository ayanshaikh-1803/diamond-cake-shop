import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createOrder } from '../store/slices/orderSlice'
import { clearCart, applyCoupon, selectCartTotal } from '../store/slices/cartSlice'
import { formatPrice } from '../utils/helpers'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import api from '../services/api'

const PAYMENT_METHODS = [
  { id: 'UPI',  label: 'UPI',                icon: '📱', desc: 'GPay, PhonePe, Paytm' },
  { id: 'Card', label: 'Credit / Debit Card', icon: '💳', desc: 'Visa, Mastercard, RuPay' },
  { id: 'COD',  label: 'Cash on Delivery',    icon: '💵', desc: 'Pay when you receive' },
]

export default function CheckoutPage() {
  const dispatch  = useDispatch()
  const navigate  = useNavigate()
  const { items, discount, coupon } = useSelector(s => s.cart)
  const total     = useSelector(selectCartTotal)
  const { loading } = useSelector(s => s.order)
  const [paymentMethod, setPaymentMethod] = useState('COD')
  const [couponCode,    setCouponCode]    = useState('')
  const [validating,    setValidating]    = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  const delivery   = total > 500 ? 0 : 40
  const finalTotal = total - discount + delivery

  if (items.length === 0) { navigate('/products'); return null }

  const validateCoupon = async () => {
    if (!couponCode.trim()) return
    setValidating(true)
    try {
      const res = await api.post('/coupons/validate', { code: couponCode, orderAmount: total })
      dispatch(applyCoupon({ coupon: res.data.coupon, discount: res.data.discount }))
      toast.success(`🎉 Saved ${formatPrice(res.data.discount)}!`)
    } catch (err) { toast.error(err.response?.data?.message || 'Invalid coupon') }
    finally { setValidating(false) }
  }

  const onSubmit = async (data) => {
    const orderItems = items.map(i => ({
      product: i.product._id, name: i.product.name,
      image: i.product.images?.[0] || '', weight: i.weight,
      price: i.price, quantity: i.quantity,
    }))
    const res = await dispatch(createOrder({
      items: orderItems, shippingAddress: data,
      paymentMethod, couponCode: coupon?.code || '',
    }))
    if (res.meta.requestStatus === 'fulfilled') {
      dispatch(clearCart())
      toast.success('Order placed! 🎉')
      navigate(`/orders/${res.payload._id}`)
    } else { toast.error(res.payload || 'Order failed') }
  }

  const Field = ({ label, error, children }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>{label}</label>
      {children}
      {error && <p style={{ fontSize: 12, color: '#ef4444' }}>⚠ {error}</p>}
    </div>
  )

  const inputSt = (err) => ({
    padding: '11px 14px', borderRadius: 12, border: `2px solid ${err ? '#ef4444' : '#e5e7eb'}`,
    fontSize: 14, outline: 'none', background: '#fafafa', width: '100%', boxSizing: 'border-box',
    fontFamily: 'Inter, sans-serif'
  })

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', paddingBottom: 60 }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#92400e,#d97706)', padding: '28px 24px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 800, color: 'white', margin: 0 }}>
            Checkout 🛍️
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, marginTop: 4 }}>
            {items.length} item{items.length > 1 ? 's' : ''} · {formatPrice(finalTotal)} total
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 28, alignItems: 'start' }}>

          {/* LEFT — Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Delivery Address */}
            <div style={{ background: 'white', borderRadius: 20, padding: '24px', border: '1px solid #f3e8d0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: '#1a1a1a', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
                📍 Delivery Address
              </h2>
              <form id="checkout-form" onSubmit={handleSubmit(onSubmit)}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <Field label="Full Name *" error={errors.fullName?.message}>
                    <input {...register('fullName', { required: 'Required' })} placeholder="Your full name" style={inputSt(errors.fullName)}
                      onFocus={e => e.target.style.borderColor = '#d97706'} onBlur={e => e.target.style.borderColor = errors.fullName ? '#ef4444' : '#e5e7eb'} />
                  </Field>
                  <Field label="Phone *" error={errors.phone?.message}>
                    <input {...register('phone', { required: 'Required' })} placeholder="+91 98765 43210" style={inputSt(errors.phone)}
                      onFocus={e => e.target.style.borderColor = '#d97706'} onBlur={e => e.target.style.borderColor = errors.phone ? '#ef4444' : '#e5e7eb'} />
                  </Field>
                </div>
                <div style={{ marginTop: 16 }}>
                  <Field label="Address *" error={errors.address?.message}>
                    <input {...register('address', { required: 'Required' })} placeholder="House/Flat no., Street, Area" style={inputSt(errors.address)}
                      onFocus={e => e.target.style.borderColor = '#d97706'} onBlur={e => e.target.style.borderColor = errors.address ? '#ef4444' : '#e5e7eb'} />
                  </Field>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 16 }}>
                  <Field label="City *" error={errors.city?.message}>
                    <input {...register('city', { required: 'Required' })} placeholder="Mumbai" style={inputSt(errors.city)}
                      onFocus={e => e.target.style.borderColor = '#d97706'} onBlur={e => e.target.style.borderColor = errors.city ? '#ef4444' : '#e5e7eb'} />
                  </Field>
                  <Field label="State *" error={errors.state?.message}>
                    <input {...register('state', { required: 'Required' })} placeholder="Maharashtra" style={inputSt(errors.state)}
                      onFocus={e => e.target.style.borderColor = '#d97706'} onBlur={e => e.target.style.borderColor = errors.state ? '#ef4444' : '#e5e7eb'} />
                  </Field>
                  <Field label="Pincode *" error={errors.pincode?.message}>
                    <input {...register('pincode', { required: 'Required' })} placeholder="400001" style={inputSt(errors.pincode)}
                      onFocus={e => e.target.style.borderColor = '#d97706'} onBlur={e => e.target.style.borderColor = errors.pincode ? '#ef4444' : '#e5e7eb'} />
                  </Field>
                </div>
              </form>
            </div>

            {/* Payment Method */}
            <div style={{ background: 'white', borderRadius: 20, padding: '24px', border: '1px solid #f3e8d0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: '#1a1a1a', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
                💳 Payment Method
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
                {PAYMENT_METHODS.map(m => (
                  <button key={m.id} type="button" onClick={() => setPaymentMethod(m.id)} style={{
                    padding: '16px 12px', borderRadius: 16, textAlign: 'center', cursor: 'pointer',
                    border: `2px solid ${paymentMethod === m.id ? '#d97706' : '#e5e7eb'}`,
                    background: paymentMethod === m.id ? '#fef9f0' : 'white',
                    transition: 'all 0.2s',
                  }}>
                    <div style={{ fontSize: 28, marginBottom: 6 }}>{m.icon}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: paymentMethod === m.id ? '#d97706' : '#374151', marginBottom: 2 }}>{m.label}</div>
                    <div style={{ fontSize: 11, color: '#9ca3af' }}>{m.desc}</div>
                    {paymentMethod === m.id && (
                      <div style={{ marginTop: 6, width: 20, height: 20, background: '#d97706', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '6px auto 0', fontSize: 11, color: 'white', fontWeight: 700 }}>✓</div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Items */}
            <div style={{ background: 'white', borderRadius: 20, padding: '20px', border: '1px solid #f3e8d0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 700, color: '#1a1a1a', marginBottom: 16 }}>
                🧺 Order Summary
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxHeight: 240, overflowY: 'auto', marginBottom: 16 }}>
                {items.map(item => (
                  <div key={`${item.product._id}-${item.weight}`} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <img src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=80&q=80'}
                      alt={item.product.name} style={{ width: 52, height: 52, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.product.name}</p>
                      <p style={{ fontSize: 11, color: '#9ca3af' }}>{item.weight} × {item.quantity}</p>
                    </div>
                    <p style={{ fontSize: 14, fontWeight: 700, color: '#d97706', flexShrink: 0 }}>{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <input value={couponCode} onChange={e => setCouponCode(e.target.value.toUpperCase())} placeholder="🏷️ Coupon code"
                  style={{ flex: 1, padding: '10px 12px', borderRadius: 12, border: '2px solid #e5e7eb', fontSize: 13, outline: 'none', fontFamily: 'Inter,sans-serif', letterSpacing: 1 }}
                  onFocus={e => e.target.style.borderColor = '#d97706'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                <button onClick={validateCoupon} disabled={validating || !couponCode}
                  style={{ padding: '10px 16px', borderRadius: 12, border: 'none', background: 'linear-gradient(135deg,#d97706,#f59e0b)', color: 'white', fontWeight: 700, fontSize: 13, cursor: 'pointer', opacity: !couponCode ? 0.5 : 1 }}>
                  {validating ? '...' : 'Apply'}
                </button>
              </div>
              {coupon && (
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 10, padding: '8px 12px', fontSize: 13, color: '#059669', marginBottom: 12, fontWeight: 600 }}>
                  ✅ Coupon {coupon.code} applied! Saved {formatPrice(discount)}
                </div>
              )}

              {/* Totals */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, borderTop: '1px solid #f3e8d0', paddingTop: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#6b7280' }}>
                  <span>Subtotal</span><span style={{ fontWeight: 600, color: '#1a1a1a' }}>{formatPrice(total)}</span>
                </div>
                {discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#059669' }}>
                    <span>Discount</span><span style={{ fontWeight: 600 }}>− {formatPrice(discount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#6b7280' }}>
                  <span>Delivery</span>
                  <span style={{ fontWeight: 600, color: delivery === 0 ? '#059669' : '#1a1a1a' }}>
                    {delivery === 0 ? '🎉 Free' : formatPrice(delivery)}
                  </span>
                </div>
                <div style={{ height: 1, background: '#f3e8d0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: '#1a1a1a' }}>Total</span>
                  <span style={{ fontSize: 20, fontWeight: 800, color: '#d97706' }}>{formatPrice(finalTotal)}</span>
                </div>
              </div>
            </div>

            {/* Place Order Button */}
            <button type="submit" form="checkout-form" disabled={loading} style={{
              width: '100%', padding: '16px', borderRadius: 16, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
              background: loading ? '#f3e8d0' : 'linear-gradient(135deg,#d97706,#f59e0b)',
              color: 'white', fontSize: 16, fontWeight: 800, fontFamily: 'Inter,sans-serif',
              boxShadow: '0 6px 20px rgba(217,119,6,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10
            }}>
              {loading ? (
                <><span style={{ width: 20, height: 20, border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} /> Placing Order...</>
              ) : `🎉 Place Order · ${formatPrice(finalTotal)}`}
            </button>

            <p style={{ textAlign: 'center', fontSize: 12, color: '#9ca3af' }}>
              🔒 Secure checkout · Free delivery above ₹500
            </p>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } } @media(max-width:768px){.checkout-grid{grid-template-columns:1fr !important;}}`}</style>
    </div>
  )
}
