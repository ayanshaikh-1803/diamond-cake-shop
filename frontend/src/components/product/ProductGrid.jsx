import ProductCard from './ProductCard'

function Spinner() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
      <div style={{
        width: 48, height: 48, borderRadius: '50%',
        border: '4px solid #fde68a', borderTopColor: '#d97706',
        animation: 'spin 0.8s linear infinite'
      }} />
      <style>{'@keyframes spin { to { transform: rotate(360deg); } }'}</style>
    </div>
  )
}

export default function ProductGrid({ products, loading, title, subtitle }) {
  if (loading) return <Spinner />

  return (
    <div>
      {(title || subtitle) && (
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          {title && (
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(26px,3.5vw,38px)', fontWeight: 800, color: '#1a1a1a', marginBottom: 8 }}>
              {title}
            </h2>
          )}
          {subtitle && <p style={{ color: '#6b7280', fontSize: 15 }}>{subtitle}</p>}
        </div>
      )}

      {!products?.length ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#9ca3af' }}>
          <div style={{ fontSize: 56, marginBottom: 12 }}>🍰</div>
          <p style={{ fontSize: 16, fontWeight: 500 }}>No products found</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 20,
        }}>
          {products.map(p => <ProductCard key={p._id} product={p} />)}
          <style>{`
            @media (max-width: 1100px) { .prod-grid { grid-template-columns: repeat(3,1fr) !important; } }
            @media (max-width: 768px)  { .prod-grid { grid-template-columns: repeat(2,1fr) !important; } }
            @media (max-width: 480px)  { .prod-grid { grid-template-columns: 1fr !important; } }
          `}</style>
        </div>
      )}
    </div>
  )
}
