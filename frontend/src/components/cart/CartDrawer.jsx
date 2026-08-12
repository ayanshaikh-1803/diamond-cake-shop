import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeCart } from '../../store/slices/uiSlice'
import { removeFromCart, updateQuantity, selectCartTotal, clearCart } from '../../store/slices/cartSlice'
import { formatPrice } from '../../utils/helpers'
import { Link } from 'react-router-dom'

export default function CartDrawer() {
  const dispatch = useDispatch()
  const { cartOpen } = useSelector(s => s.ui)
  const { items, discount } = useSelector(s => s.cart)
  const total    = useSelector(selectCartTotal)
  const delivery = total > 500 ? 0 : total > 0 ? 40 : 0
  const finalTotal = total - discount + delivery

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [cartOpen])

  if (!cartOpen) return null

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999 }}>
      {/* Overlay */}
      <div
        onClick={() => dispatch(closeCart())}
        style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(2px)' }}
      />

      {/* Drawer */}
      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0, width: '100%', maxWidth: 420,
        background: 'white', display: 'flex', flexDirection: 'column',
        boxShadow: '-8px 0 40px rgba(0,0,0,0.15)',
        animation: 'slideInRight 0.3s ease',
      }}>

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 24px', borderBottom: '1px solid #f3e8d0',
          background: 'linear-gradient(135deg,#92400e,#d97706)', color: 'white'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 22 }}>🛒</span>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, margin: 0 }}>Your Cart</h2>
              <p style={{ fontSize: 12, opacity: 0.8, margin: 0 }}>{items.length} item{items.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {items.length > 0 && (
              <button onClick={() => dispatch(clearCart())} style={{
                padding: '6px 12px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.4)',
                background: 'transparent', color: 'white', fontSize: 12, cursor: 'pointer', fontWeight: 600
              }}>Clear</button>
            )}
            <button onClick={() => dispatch(closeCart())} style={{
              width: 36, height: 36, borderRadius: 10, border: '1px solid rgba(255,255,255,0.4)',
              background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: 18, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>✕</button>
          </div>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: items.length ? '16px' : '0' }}>
          {items.length === 0 ? (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, textAlign: 'center' }}>
              <div style={{ fontSize: 72, marginBottom: 16 }}>🛒</div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: '#1a1a1a', marginBottom: 8 }}>Cart is Empty</h3>
              <p style={{ color: '#9ca3af', fontSize: 14, marginBottom: 24, lineHeight: 1.6 }}>Add some delicious items from our bakery!</p>
              <button onClick={() => dispatch(closeCart())} style={{
                padding: '12px 28px', background: 'linear-gradient(135deg,#d97706,#f59e0b)',
                color: 'white', border: 'none', borderRadius: 12, fontWeight: 700, cursor: 'pointer', fontSize: 14
              }}>Browse Products</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {items.map(item => {
                const key = `${item.product._id}-${item.weight}`
                return (
                  <div key={key} style={{
                    display: 'flex', gap: 12, background: '#fffbf5', borderRadius: 16, padding: 12,
                    border: '1px solid #f3e8d0'
                  }}>
                    {/* Image */}
                    <img
                      src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=120&q=80'}
                      alt={item.product.name}
                      style={{ width: 72, height: 72, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }}
                    />

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 700, fontSize: 14, color: '#1a1a1a', marginBottom: 2,
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.product.name}
                      </p>
                      <p style={{ fontSize: 12, color: '#9ca3af', marginBottom: 8 }}>{item.weight}</p>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        {/* Qty Controls */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 0, background: 'white', borderRadius: 10, border: '1.5px solid #e5e7eb', overflow: 'hidden' }}>
                          <button
                            onClick={() => {
                              if (item.quantity <= 1) dispatch(removeFromCart(key))
                              else dispatch(updateQuantity({ key, quantity: item.quantity - 1 }))
                            }}
                            style={{ width: 30, height: 30, background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#d97706', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            −
                          </button>
                          <span style={{ width: 28, textAlign: 'center', fontWeight: 700, fontSize: 14 }}>{item.quantity}</span>
                          <button
                            onClick={() => dispatch(updateQuantity({ key, quantity: item.quantity + 1 }))}
                            style={{ width: 30, height: 30, background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#d97706', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            +
                          </button>
                        </div>

                        {/* Price */}
                        <div style={{ textAlign: 'right' }}>
                          <p style={{ fontWeight: 800, color: '#d97706', fontSize: 15 }}>{formatPrice(item.price * item.quantity)}</p>
                          <p style={{ fontSize: 11, color: '#9ca3af' }}>{formatPrice(item.price)} each</p>
                        </div>
                      </div>
                    </div>

                    {/* Remove */}
                    <button onClick={() => dispatch(removeFromCart(key))}
                      style={{ alignSelf: 'flex-start', background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#d1d5db', padding: 4 }}
                      onMouseEnter={e => e.target.style.color = '#ef4444'}
                      onMouseLeave={e => e.target.style.color = '#d1d5db'}>
                      🗑️
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Summary + Checkout */}
        {items.length > 0 && (
          <div style={{ borderTop: '1px solid #f3e8d0', padding: '20px 24px' }}>
            {/* Progress bar */}
            {total <= 500 && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6b7280', marginBottom: 6 }}>
                  <span>Add {formatPrice(500 - total)} more for free delivery</span>
                  <span>{Math.round((total / 500) * 100)}%</span>
                </div>
                <div style={{ height: 6, background: '#f3e8d0', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${Math.min((total / 500) * 100, 100)}%`, background: 'linear-gradient(90deg,#d97706,#f59e0b)', borderRadius: 3, transition: 'width 0.3s' }} />
                </div>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#6b7280' }}>
                <span>Subtotal</span><span style={{ fontWeight: 600, color: '#1a1a1a' }}>{formatPrice(total)}</span>
              </div>
              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#059669' }}>
                  <span>Discount</span><span style={{ fontWeight: 600 }}>−{formatPrice(discount)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#6b7280' }}>
                <span>Delivery</span>
                <span style={{ fontWeight: 600, color: delivery === 0 ? '#059669' : '#1a1a1a' }}>
                  {delivery === 0 ? '🎉 Free' : formatPrice(delivery)}
                </span>
              </div>
              <div style={{ height: 1, background: '#f3e8d0', margin: '4px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 800, fontSize: 16, color: '#1a1a1a' }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: 18, color: '#d97706' }}>{formatPrice(finalTotal)}</span>
              </div>
            </div>

            <Link to="/checkout" onClick={() => dispatch(closeCart())} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              width: '100%', padding: '15px', background: 'linear-gradient(135deg,#d97706,#f59e0b)',
              color: 'white', borderRadius: 14, fontWeight: 700, fontSize: 15,
              textDecoration: 'none', boxShadow: '0 4px 16px rgba(217,119,6,0.35)',
            }}>
              Proceed to Checkout →
            </Link>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </div>
  )
}
