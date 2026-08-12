import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchOrderById } from '../store/slices/orderSlice'
import { formatPrice, formatDate } from '../utils/helpers'
import Spinner from '../components/ui/Spinner'

const STEPS = ['Order Placed', 'Preparing', 'Baking', 'Out for Delivery', 'Delivered']
const STEP_ICONS = ['📋', '👨‍🍳', '🔥', '🛵', '✅']

const STATUS_COLORS = {
  'Order Placed':     { bg: '#eff6ff', text: '#1d4ed8', dot: '#3b82f6' },
  'Preparing':        { bg: '#fefce8', text: '#92400e', dot: '#f59e0b' },
  'Baking':           { bg: '#fff7ed', text: '#c2410c', dot: '#f97316' },
  'Out for Delivery': { bg: '#f5f3ff', text: '#6d28d9', dot: '#8b5cf6' },
  'Delivered':        { bg: '#f0fdf4', text: '#166534', dot: '#22c55e' },
  'Cancelled':        { bg: '#fef2f2', text: '#991b1b', dot: '#ef4444' },
}

export default function OrderDetailPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { order, loading } = useSelector(s => s.order)

  useEffect(() => { dispatch(fetchOrderById(id)) }, [id, dispatch])

  if (loading || !order) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 60, marginBottom: 16 }}>🍞</div>
        <div style={{ width: 40, height: 40, border: '4px solid #fde68a', borderTopColor: '#d97706', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto' }} />
        <style>{'@keyframes spin{to{transform:rotate(360deg)}}'}</style>
      </div>
    </div>
  )

  const currentStep = STEPS.indexOf(order.orderStatus)
  const sc = STATUS_COLORS[order.orderStatus] || STATUS_COLORS['Order Placed']

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', paddingBottom: 60 }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#92400e,#d97706)', padding: '28px 24px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                <Link to="/orders" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, textDecoration: 'none' }}>← My Orders</Link>
              </div>
              <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 800, color: 'white', margin: 0 }}>
                Order Details
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, marginTop: 4 }}>
                #{order._id.slice(-8).toUpperCase()} · {formatDate(order.createdAt)}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ background: sc.bg, color: sc.text, padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 700 }}>
                {order.orderStatus}
              </span>
              <a href={`/api/orders/${order._id}/invoice`} target="_blank" rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.15)', color: 'white', padding: '8px 16px', borderRadius: 12, textDecoration: 'none', fontSize: 13, fontWeight: 600, border: '1px solid rgba(255,255,255,0.3)' }}>
                📄 Invoice
              </a>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Order Tracking */}
        <div style={{ background: 'white', borderRadius: 20, padding: '28px', border: '1px solid #f3e8d0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700, color: '#1a1a1a', marginBottom: 28 }}>
            🚚 Order Tracking
          </h2>
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between' }}>
            {/* Progress Line */}
            <div style={{ position: 'absolute', top: 20, left: '10%', right: '10%', height: 4, background: '#f3e8d0', borderRadius: 2, zIndex: 0 }}>
              <div style={{
                height: '100%', borderRadius: 2,
                background: 'linear-gradient(90deg,#d97706,#f59e0b)',
                width: currentStep <= 0 ? '0%' : `${Math.min((currentStep / (STEPS.length - 1)) * 100, 100)}%`,
                transition: 'width 0.5s ease'
              }} />
            </div>

            {STEPS.map((step, i) => {
              const done    = i < currentStep
              const current = i === currentStep
              return (
                <div key={step} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, zIndex: 1, flex: 1 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: '50%',
                    background: done ? 'linear-gradient(135deg,#d97706,#f59e0b)' : current ? 'white' : 'white',
                    border: `3px solid ${done || current ? '#d97706' : '#e5e7eb'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: done ? 16 : 18,
                    boxShadow: current ? '0 0 0 5px rgba(217,119,6,0.15)' : 'none',
                    transition: 'all 0.3s'
                  }}>
                    {done ? '✓' : STEP_ICONS[i]}
                  </div>
                  <p style={{ fontSize: 11, fontWeight: current ? 700 : 500, color: done || current ? '#d97706' : '#9ca3af', textAlign: 'center', lineHeight: 1.3 }}>
                    {step}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Order Items */}
        <div style={{ background: 'white', borderRadius: 20, padding: '24px', border: '1px solid #f3e8d0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700, color: '#1a1a1a', marginBottom: 16 }}>
            🧺 Order Items
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {order.items.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '12px', background: '#fffbf5', borderRadius: 14, border: '1px solid #f3e8d0' }}>
                <img src={item.image || 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=80&q=80'}
                  alt={item.name} style={{ width: 60, height: 60, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, fontSize: 15, color: '#1a1a1a', marginBottom: 3 }}>{item.name}</p>
                  <p style={{ fontSize: 13, color: '#6b7280' }}>{item.weight} × {item.quantity}</p>
                </div>
                <p style={{ fontWeight: 800, fontSize: 16, color: '#d97706', flexShrink: 0 }}>
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Delivery Address */}
          <div style={{ background: 'white', borderRadius: 20, padding: '24px', border: '1px solid #f3e8d0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 16, fontWeight: 700, color: '#1a1a1a', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              📍 Delivery Address
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 14, color: '#4b5563', lineHeight: 1.7 }}>
              <p style={{ fontWeight: 700, color: '#1a1a1a', fontSize: 15 }}>{order.shippingAddress?.fullName}</p>
              <p>📞 {order.shippingAddress?.phone}</p>
              <p>{order.shippingAddress?.address}</p>
              <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} — {order.shippingAddress?.pincode}</p>
            </div>
          </div>

          {/* Payment Summary */}
          <div style={{ background: 'white', borderRadius: 20, padding: '24px', border: '1px solid #f3e8d0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 16, fontWeight: 700, color: '#1a1a1a', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              💳 Payment Summary
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#6b7280' }}>Method</span>
                <span style={{ fontWeight: 600, color: '#1a1a1a' }}>{order.paymentMethod}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#6b7280' }}>Status</span>
                <span style={{ fontWeight: 700, color: order.paymentStatus === 'paid' ? '#059669' : '#f59e0b', textTransform: 'capitalize' }}>
                  {order.paymentStatus === 'paid' ? '✅ Paid' : '⏳ ' + order.paymentStatus}
                </span>
              </div>
              <div style={{ height: 1, background: '#f3e8d0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#6b7280' }}>Items</span>
                <span style={{ fontWeight: 600, color: '#1a1a1a' }}>{formatPrice(order.itemsPrice)}</span>
              </div>
              {order.discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#6b7280' }}>Discount</span>
                  <span style={{ fontWeight: 600, color: '#059669' }}>− {formatPrice(order.discountAmount)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#6b7280' }}>Delivery</span>
                <span style={{ fontWeight: 600, color: order.deliveryCharge === 0 ? '#059669' : '#1a1a1a' }}>
                  {order.deliveryCharge === 0 ? '🎉 Free' : formatPrice(order.deliveryCharge)}
                </span>
              </div>
              <div style={{ height: 1, background: '#f3e8d0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 800, fontSize: 15, color: '#1a1a1a' }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: 18, color: '#d97706' }}>{formatPrice(order.totalPrice)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link to="/products" style={{
            padding: '13px 28px', borderRadius: 14, border: '2px solid #d97706',
            color: '#d97706', fontWeight: 700, textDecoration: 'none', fontSize: 14
          }}>Continue Shopping</Link>
          <Link to="/orders" style={{
            padding: '13px 28px', borderRadius: 14,
            background: 'linear-gradient(135deg,#d97706,#f59e0b)',
            color: 'white', fontWeight: 700, textDecoration: 'none', fontSize: 14,
            boxShadow: '0 4px 14px rgba(217,119,6,0.3)'
          }}>All Orders</Link>
        </div>
      </div>
      <style>{'@keyframes spin{to{transform:rotate(360deg)}}'}</style>
    </div>
  )
}
