import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'
import { formatPrice, truncate } from '../../utils/helpers'
import toast from 'react-hot-toast'

function Stars({ rating }) {
  return (
    <span style={{ color: '#f59e0b', fontSize: 13 }}>
      {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
    </span>
  )
}

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const [hovered, setHovered] = useState(false)

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch(addToCart({
      product,
      weight: product.weights?.[0]?.label || '500g',
      price:  product.weights?.[0]?.price  || product.price,
      quantity: 1,
    }))
    toast.success(`${product.name} added! 🛒`)
  }

  const finalPrice = product.discount > 0
    ? Math.round(product.price - (product.price * product.discount / 100))
    : product.price

  return (
    <Link to={`/products/${product._id}`} style={{ textDecoration: 'none' }}>
      <div
        style={{
          background: 'white', borderRadius: 20, overflow: 'hidden',
          border: '1px solid #f3e8d0',
          boxShadow: hovered ? '0 12px 40px rgba(0,0,0,0.12)' : '0 2px 12px rgba(0,0,0,0.04)',
          transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
          transition: 'all 0.25s ease', cursor: 'pointer',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image */}
        <div style={{ position: 'relative', paddingTop: '75%', background: '#fef9f0', overflow: 'hidden' }}>
          <img
            src={product.images?.[0] || 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80'}
            alt={product.name}
            style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
              transform: hovered ? 'scale(1.06)' : 'scale(1)', transition: 'transform 0.4s ease'
            }}
          />

          {/* Badges */}
          <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', flexDirection: 'column', gap: 5 }}>
            {product.isBestSeller && (
              <span style={{ background: '#d97706', color: 'white', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
                🔥 Best Seller
              </span>
            )}
            {product.isNewArrival && (
              <span style={{ background: '#059669', color: 'white', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
                ✨ New
              </span>
            )}
            {product.discount > 0 && (
              <span style={{ background: '#ef4444', color: 'white', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
                {product.discount}% OFF
              </span>
            )}
          </div>

          {/* Out of stock overlay */}
          {product.stock === 0 && (
            <div style={{
              position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <span style={{ background: 'white', color: '#374151', padding: '8px 18px', borderRadius: 30, fontWeight: 700, fontSize: 13 }}>
                Out of Stock
              </span>
            </div>
          )}

          {/* Low stock */}
          {product.stock > 0 && product.stock <= 5 && (
            <div style={{ position: 'absolute', bottom: 8, left: 8 }}>
              <span style={{ background: '#f97316', color: 'white', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
                Only {product.stock} left!
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: '14px 14px 16px' }}>
          <p style={{ fontSize: 11, color: '#d97706', fontWeight: 600, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            {product.category?.icon} {product.category?.name}
          </p>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#1a1a1a', marginBottom: 6, lineHeight: 1.3 }}>
            {truncate(product.name, 38)}
          </h3>

          {/* Stars */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 10 }}>
            <Stars rating={product.rating} />
            <span style={{ fontSize: 12, color: '#9ca3af' }}>({product.numReviews})</span>
          </div>

          {/* Price + Cart */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: 17, fontWeight: 800, color: '#d97706' }}>{formatPrice(finalPrice)}</span>
              {product.discount > 0 && (
                <span style={{ fontSize: 12, color: '#9ca3af', textDecoration: 'line-through', marginLeft: 6 }}>
                  {formatPrice(product.price)}
                </span>
              )}
            </div>
            {product.stock > 0 && (
              <button
                onClick={handleAddToCart}
                style={{
                  width: 38, height: 38, borderRadius: 12, border: 'none', cursor: 'pointer',
                  background: 'linear-gradient(135deg,#d97706,#f59e0b)', color: 'white', fontSize: 16,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 2px 10px rgba(217,119,6,0.35)',
                  transform: hovered ? 'scale(1.1)' : 'scale(1)', transition: 'transform 0.2s ease'
                }}
              >🛒</button>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
