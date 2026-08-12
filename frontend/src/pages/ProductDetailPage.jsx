import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProductById } from '../store/slices/productSlice'
import { addToCart } from '../store/slices/cartSlice'
import { formatPrice, formatDate } from '../utils/helpers'
import api from '../services/api'
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'
import ProductGrid from '../components/product/ProductGrid'

function Stars({ rating, size = 16 }) {
  return (
    <span style={{ color: '#f59e0b', fontSize: size, letterSpacing: 1 }}>
      {'★'.repeat(Math.round(rating))}
      <span style={{ color: '#e5e7eb' }}>{'★'.repeat(5 - Math.round(rating))}</span>
    </span>
  )
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { product, loading } = useSelector(s => s.product)
  const { user } = useSelector(s => s.auth)

  const [selectedWeight, setSelectedWeight] = useState(null)
  const [quantity,  setQuantity]  = useState(1)
  const [activeImg, setActiveImg] = useState(0)
  const [reviews,   setReviews]   = useState([])
  const [recommendations, setRecommendations] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const { register, handleSubmit, reset } = useForm()

  useEffect(() => {
    dispatch(fetchProductById(id))
    api.get(`/reviews/${id}`).then(r => setReviews(r.data.reviews || [])).catch(() => {})
    api.get(`/products/${id}/recommend`).then(r => setRecommendations(r.data.recommendations || [])).catch(() => {})
    setActiveImg(0)
    setQuantity(1)
  }, [id, dispatch])

  useEffect(() => {
    if (product?.weights?.length) setSelectedWeight(product.weights[0])
  }, [product])

  if (loading || !product) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 60, marginBottom: 16 }}>🎂</div>
        <div style={{ width: 44, height: 44, border: '4px solid #fde68a', borderTopColor: '#d97706', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto' }} />
        <style>{'@keyframes spin{to{transform:rotate(360deg)}}'}</style>
      </div>
    </div>
  )

  const price = selectedWeight?.price || product.price
  const finalPrice = product.discount > 0 ? Math.round(price - price * product.discount / 100) : price
  const images = product.images?.length ? product.images : ['https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80']

  const handleAddToCart = () => {
    dispatch(addToCart({ product, weight: selectedWeight?.label || '500g', price: finalPrice, quantity }))
    toast.success(`${product.name} added to cart! 🛒`)
  }

  const submitReview = async (data) => {
    if (!user) return toast.error('Please login to write a review')
    setSubmitting(true)
    try {
      const res = await api.post(`/reviews/${id}`, data)
      setReviews(prev => [res.data.review, ...prev])
      toast.success('Review submitted! ⭐')
      reset()
    } catch (err) { toast.error(err.response?.data?.message || 'Error submitting review') }
    finally { setSubmitting(false) }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>
      {/* Breadcrumb */}
      <div style={{ background: 'white', borderBottom: '1px solid #f3e8d0', padding: '12px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 8, fontSize: 13, color: '#9ca3af', alignItems: 'center' }}>
          <Link to="/" style={{ color: '#9ca3af', textDecoration: 'none' }}>Home</Link>
          <span>›</span>
          <Link to="/products" style={{ color: '#9ca3af', textDecoration: 'none' }}>Shop</Link>
          <span>›</span>
          <span style={{ color: '#d97706', fontWeight: 600 }}>{product.name}</span>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>

        {/* ── Main Product Section ── */}
        <div style={{ background: 'white', borderRadius: 24, overflow: 'hidden', border: '1px solid #f3e8d0', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', marginBottom: 28 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>

            {/* LEFT — Images */}
            <div style={{ padding: 28, borderRight: '1px solid #f9fafb' }}>
              {/* Main Image */}
              <div style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', background: '#fef9f0', marginBottom: 14, aspectRatio: '1/1' }}>
                <img
                  src={images[activeImg]}
                  alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                {/* Discount badge */}
                {product.discount > 0 && (
                  <div style={{ position: 'absolute', top: 14, right: 14, background: '#ef4444', color: 'white', padding: '5px 12px', borderRadius: 20, fontSize: 13, fontWeight: 700 }}>
                    {product.discount}% OFF
                  </div>
                )}
                {product.isBestSeller && (
                  <div style={{ position: 'absolute', top: 14, left: 14, background: 'linear-gradient(135deg,#d97706,#f59e0b)', color: 'white', padding: '5px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                    🔥 Best Seller
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
                  {images.map((img, i) => (
                    <button key={i} onClick={() => setActiveImg(i)} style={{
                      width: 64, height: 64, borderRadius: 12, overflow: 'hidden', flexShrink: 0,
                      border: `3px solid ${activeImg === i ? '#d97706' : 'transparent'}`,
                      padding: 0, cursor: 'pointer', background: 'none',
                    }}>
                      <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT — Details */}
            <div style={{ padding: '32px 32px 28px' }}>
              {/* Category */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
                <span style={{ background: '#fef3c7', color: '#d97706', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                  {product.category?.icon} {product.category?.name}
                </span>
                {product.isNewArrival && <span style={{ background: '#d1fae5', color: '#059669', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>✨ New</span>}
              </div>

              {/* Name */}
              <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(22px,3vw,32px)', fontWeight: 800, color: '#1a1a1a', lineHeight: 1.2, marginBottom: 12 }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                <Stars rating={product.rating} size={18} />
                <span style={{ fontSize: 14, color: '#6b7280' }}>{product.rating} ({product.numReviews} reviews)</span>
              </div>

              {/* Price */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 22 }}>
                <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 36, fontWeight: 800, color: '#d97706' }}>
                  {formatPrice(finalPrice)}
                </span>
                {product.discount > 0 && (
                  <span style={{ fontSize: 20, color: '#9ca3af', textDecoration: 'line-through' }}>
                    {formatPrice(price)}
                  </span>
                )}
                {product.discount > 0 && (
                  <span style={{ background: '#fef2f2', color: '#ef4444', padding: '3px 10px', borderRadius: 10, fontSize: 13, fontWeight: 700 }}>
                    Save {formatPrice(price - finalPrice)}
                  </span>
                )}
              </div>

              {/* Weight Selector */}
              {product.weights?.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    Select Weight
                  </p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {product.weights.map(w => (
                      <button key={w.label} onClick={() => setSelectedWeight(w)} style={{
                        padding: '9px 18px', borderRadius: 12, cursor: 'pointer', fontSize: 13, fontWeight: 600, transition: 'all 0.2s',
                        border: `2px solid ${selectedWeight?.label === w.label ? '#d97706' : '#e5e7eb'}`,
                        background: selectedWeight?.label === w.label ? '#fef3c7' : 'white',
                        color: selectedWeight?.label === w.label ? '#d97706' : '#374151',
                      }}>
                        {w.label} — {formatPrice(w.price)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Stock */}
              <div style={{ marginBottom: 22 }}>
                {product.stock > 0 ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#f0fdf4', color: '#166534', padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 600 }}>
                    ✅ In Stock ({product.stock} available)
                  </span>
                ) : (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#fef2f2', color: '#991b1b', padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 600 }}>
                    ❌ Out of Stock
                  </span>
                )}
              </div>

              {/* Quantity + Add to Cart */}
              {product.stock > 0 && (
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 24 }}>
                  <div style={{ display: 'flex', alignItems: 'center', border: '2px solid #e5e7eb', borderRadius: 14, overflow: 'hidden', background: 'white' }}>
                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))} style={{ width: 44, height: 44, background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: '#d97706', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                    <span style={{ width: 44, textAlign: 'center', fontWeight: 700, fontSize: 16 }}>{quantity}</span>
                    <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} style={{ width: 44, height: 44, background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: '#d97706', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                  </div>
                  <button onClick={handleAddToCart} style={{
                    flex: 1, padding: '13px 24px', borderRadius: 14, border: 'none', cursor: 'pointer',
                    background: 'linear-gradient(135deg,#d97706,#f59e0b)', color: 'white',
                    fontSize: 15, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    boxShadow: '0 4px 16px rgba(217,119,6,0.35)', transition: 'all 0.2s'
                  }}>
                    🛒 Add to Cart
                  </button>
                </div>
              )}

              {/* Divider */}
              <div style={{ height: 1, background: '#f3e8d0', marginBottom: 18 }} />

              {/* Meta Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {product.ingredients && (
                  <div style={{ display: 'flex', gap: 8, fontSize: 13 }}>
                    <span style={{ color: '#9ca3af', minWidth: 120 }}>🧪 Ingredients:</span>
                    <span style={{ color: '#374151' }}>{product.ingredients}</span>
                  </div>
                )}
                {product.expiryDays && (
                  <div style={{ display: 'flex', gap: 8, fontSize: 13 }}>
                    <span style={{ color: '#9ca3af', minWidth: 120 }}>⏱️ Best Before:</span>
                    <span style={{ color: '#374151' }}>{product.expiryDays} days from baking</span>
                  </div>
                )}
                {product.manufacturingDate && (
                  <div style={{ display: 'flex', gap: 8, fontSize: 13 }}>
                    <span style={{ color: '#9ca3af', minWidth: 120 }}>🗓️ Baked On:</span>
                    <span style={{ color: '#374151' }}>{formatDate(product.manufacturingDate)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div style={{ padding: '24px 32px', borderTop: '1px solid #f9fafb' }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700, color: '#1a1a1a', marginBottom: 10 }}>
                About This Product
              </h3>
              <p style={{ color: '#6b7280', lineHeight: 1.8, fontSize: 14 }}>{product.description}</p>
            </div>
          )}
        </div>

        {/* ── Reviews ── */}
        <div style={{ background: 'white', borderRadius: 24, padding: '28px 32px', border: '1px solid #f3e8d0', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', marginBottom: 28 }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 800, color: '#1a1a1a', marginBottom: 24 }}>
            ⭐ Customer Reviews
            {reviews.length > 0 && <span style={{ fontSize: 14, fontWeight: 400, color: '#9ca3af', marginLeft: 10 }}>({reviews.length})</span>}
          </h2>

          {/* Write Review */}
          {user ? (
            <div style={{ background: '#fffbf5', border: '2px solid #f3e8d0', borderRadius: 18, padding: '20px 24px', marginBottom: 28 }}>
              <h4 style={{ fontWeight: 700, color: '#374151', marginBottom: 14, fontSize: 15 }}>✍️ Write a Review</h4>
              <form onSubmit={handleSubmit(submitReview)}>
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Rating</label>
                  <select {...register('rating')} defaultValue="5" style={{ padding: '9px 14px', borderRadius: 12, border: '2px solid #e5e7eb', fontSize: 14, outline: 'none', background: 'white', cursor: 'pointer', width: '100%', maxWidth: 200 }}>
                    {[5,4,3,2,1].map(r => <option key={r} value={r}>{'⭐'.repeat(r)} — {r} Star{r > 1 ? 's' : ''}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Your Review</label>
                  <textarea {...register('comment', { required: true })} placeholder="Share your experience with this product..." rows={3}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: 14, border: '2px solid #e5e7eb', fontSize: 14, outline: 'none', resize: 'none', fontFamily: 'Inter,sans-serif', boxSizing: 'border-box' }}
                    onFocus={e => e.target.style.borderColor = '#d97706'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                </div>
                <button type="submit" disabled={submitting} style={{
                  padding: '11px 24px', borderRadius: 12, border: 'none', cursor: 'pointer',
                  background: 'linear-gradient(135deg,#d97706,#f59e0b)', color: 'white', fontWeight: 700, fontSize: 14,
                  display: 'flex', alignItems: 'center', gap: 8
                }}>
                  {submitting ? '...' : '⭐ Submit Review'}
                </button>
              </form>
            </div>
          ) : (
            <div style={{ background: '#fef9f0', border: '2px dashed #f3e8d0', borderRadius: 16, padding: '20px', textAlign: 'center', marginBottom: 24 }}>
              <p style={{ color: '#6b7280', fontSize: 14 }}>
                <Link to="/login" style={{ color: '#d97706', fontWeight: 700 }}>Login</Link> to write a review
              </p>
            </div>
          )}

          {/* Reviews List */}
          {reviews.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#9ca3af' }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>💬</div>
              <p style={{ fontSize: 15 }}>No reviews yet. Be the first to review!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {reviews.map(r => (
                <div key={r._id} style={{ display: 'flex', gap: 14, paddingBottom: 16, borderBottom: '1px solid #f9fafb' }}>
                  <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg,#d97706,#f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 16, flexShrink: 0 }}>
                    {r.name?.[0]?.toUpperCase()}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <div>
                        <span style={{ fontWeight: 700, fontSize: 14, color: '#1a1a1a' }}>{r.name}</span>
                        <span style={{ marginLeft: 10 }}><Stars rating={r.rating} size={13} /></span>
                      </div>
                      <span style={{ fontSize: 12, color: '#9ca3af' }}>{formatDate(r.createdAt)}</span>
                    </div>
                    <p style={{ fontSize: 14, color: '#4b5563', lineHeight: 1.6 }}>{r.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Recommendations ── */}
        {recommendations.length > 0 && (
          <div>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, fontWeight: 800, color: '#1a1a1a', marginBottom: 20 }}>
              You Might Also Like
            </h2>
            <ProductGrid products={recommendations} />
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .product-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
