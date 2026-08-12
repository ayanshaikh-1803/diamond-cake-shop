import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMyOrders } from '../store/slices/orderSlice'
import { Link } from 'react-router-dom'
import { formatPrice, formatDate } from '../utils/helpers'

const STATUS_COLORS = {
  'Order Placed':     { bg: '#eff6ff', text: '#1d4ed8' },
  'Preparing':        { bg: '#fefce8', text: '#92400e' },
  'Baking':           { bg: '#fff7ed', text: '#c2410c' },
  'Out for Delivery': { bg: '#f5f3ff', text: '#6d28d9' },
  'Delivered':        { bg: '#f0fdf4', text: '#166534' },
  'Cancelled':        { bg: '#fef2f2', text: '#991b1b' },
}

export default function OrdersPage() {
  const dispatch = useDispatch()
  const { orders, loading } = useSelector(s => s.order)

  useEffect(() => { dispatch(fetchMyOrders()) }, [dispatch])

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', paddingBottom: 60 }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#92400e,#d97706)', padding: '28px 24px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 800, color: 'white', margin: 0 }}>
            My Orders 📦
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, marginTop: 4 }}>
            Track and manage all your orders
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '28px 24px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div style={{ width: 44, height: 44, border: '4px solid #fde68a', borderTopColor: '#d97706', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 16px' }} />
            <p style={{ color: '#6b7280' }}>Loading orders...</p>
            <style>{'@keyframes spin{to{transform:rotate(360deg)}}'}</style>
          </div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px', background: 'white', borderRadius: 24, border: '1px solid #f3e8d0' }}>
            <div style={{ fontSize: 72, marginBottom: 16 }}>📭</div>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, fontWeight: 700, color: '#1a1a1a', marginBottom: 8 }}>No orders yet</h3>
            <p style={{ color: '#6b7280', marginBottom: 24, fontSize: 15 }}>Looks like you haven't ordered anything yet!</p>
            <Link to="/products" style={{
              display: 'inline-block', background: 'linear-gradient(135deg,#d97706,#f59e0b)',
              color: 'white', padding: '13px 28px', borderRadius: 14, textDecoration: 'none', fontWeight: 700
            }}>Start Shopping →</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {orders.map(order => {
              const sc = STATUS_COLORS[order.orderStatus] || STATUS_COLORS['Order Placed']
              return (
                <Link key={order._id} to={`/orders/${order._id}`} style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: 'white', borderRadius: 20, padding: '20px 24px',
                    border: '1px solid #f3e8d0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                    transition: 'all 0.2s', cursor: 'pointer'
                  }}
                    onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                    onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)'; e.currentTarget.style.transform = 'translateY(0)' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                      <div>
                        <p style={{ fontWeight: 700, fontSize: 15, color: '#1a1a1a', marginBottom: 3 }}>
                          Order #{order._id.slice(-8).toUpperCase()}
                        </p>
                        <p style={{ fontSize: 13, color: '#9ca3af' }}>{formatDate(order.createdAt)}</p>
                      </div>
                      <span style={{ background: sc.bg, color: sc.text, padding: '5px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                        {order.orderStatus}
                      </span>
                    </div>

                    {/* Item images */}
                    <div style={{ display: 'flex', gap: 8, marginBottom: 14, overflow: 'hidden' }}>
                      {order.items?.slice(0, 5).map((item, i) => (
                        <img key={i} src={item.image || 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=60&q=80'}
                          alt={item.name} style={{ width: 48, height: 48, borderRadius: 10, objectFit: 'cover', border: '2px solid #f3e8d0', flexShrink: 0 }} />
                      ))}
                      {order.items?.length > 5 && (
                        <div style={{ width: 48, height: 48, borderRadius: 10, background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#d97706', flexShrink: 0 }}>
                          +{order.items.length - 5}
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p style={{ fontSize: 13, color: '#6b7280' }}>
                        {order.items?.length} item{order.items?.length > 1 ? 's' : ''} · {order.paymentMethod}
                      </p>
                      <p style={{ fontWeight: 800, fontSize: 17, color: '#d97706' }}>{formatPrice(order.totalPrice)}</p>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
