import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { fetchProducts } from '../store/slices/productSlice'
import ProductGrid from '../components/product/ProductGrid'

const CATS = [
  { name: 'All',         slug: '',           emoji: '🛍️' },
  { name: 'Cakes',       slug: 'cakes',      emoji: '🎂' },
  { name: 'Bread',       slug: 'bread',      emoji: '🍞' },
  { name: 'Cupcakes',    slug: 'cupcakes',   emoji: '🧁' },
  { name: 'Pastries',    slug: 'pastries',   emoji: '🥐' },
  { name: 'Cookies',     slug: 'cookies',    emoji: '🍪' },
  { name: 'Donuts',      slug: 'donuts',     emoji: '🍩' },
  { name: 'Brownies',    slug: 'brownies',   emoji: '🍫' },
  { name: 'Puffs',       slug: 'puffs',      emoji: '🥧' },
  { name: 'Pizza Base',  slug: 'pizza-base', emoji: '🍕' },
  { name: 'Baguette',    slug: 'baguette',   emoji: '🥖' },
]

const SORTS = [
  { label: 'Newest',        value: 'newest' },
  { label: 'Price ↑',       value: 'price-asc' },
  { label: 'Price ↓',       value: 'price-desc' },
  { label: 'Top Rated',     value: 'rating' },
]

export default function ProductsPage() {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const { products, loading, total, pages } = useSelector(s => s.product)

  const [search,   setSearch]   = useState(searchParams.get('search')   || '')
  const [category, setCategory] = useState(searchParams.get('category') || '')
  const [sort,     setSort]     = useState('newest')
  const [page,     setPage]     = useState(1)

  useEffect(() => {
    const params = { limit: 12, page, sort }
    if (search)   params.search   = search
    if (category) params.category = category
    dispatch(fetchProducts(params))
  }, [search, category, sort, page, dispatch])

  const setCategory_ = (slug) => { setCategory(slug); setPage(1) }
  const setSearch_   = (val)  => { setSearch(val);    setPage(1) }
  const setSort_     = (val)  => { setSort(val);      setPage(1) }

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>

      {/* ── Header ── */}
      <div style={{ background: 'linear-gradient(135deg,#92400e,#d97706,#f59e0b)', padding: '40px 24px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(26px,4vw,42px)', fontWeight: 800, color: 'white', marginBottom: 6 }}>
            Our Bakery Shop 🛍️
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, marginBottom: 22 }}>
            {total} fresh products available
          </p>

          {/* Search bar */}
          <div style={{ position: 'relative', maxWidth: 500 }}>
            <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>🔍</span>
            <input
              value={search}
              onChange={e => setSearch_(e.target.value)}
              placeholder="Search cakes, bread, cookies..."
              style={{
                width: '100%', paddingLeft: 44, paddingRight: search ? 40 : 16,
                paddingTop: 13, paddingBottom: 13, borderRadius: 14, border: 'none',
                fontSize: 14, background: 'rgba(255,255,255,0.95)', outline: 'none',
                boxShadow: '0 4px 20px rgba(0,0,0,0.12)', color: '#1a1a1a',
                boxSizing: 'border-box'
              }}
            />
            {search && (
              <button onClick={() => setSearch_('')} style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#9ca3af'
              }}>✕</button>
            )}
          </div>
        </div>
      </div>

      {/* ── Category Tabs ── */}
      <div style={{ background: 'white', borderBottom: '1px solid #f3e8d0', position: 'sticky', top: 68, zIndex: 30, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', overflowX: 'auto' }}>
          <div style={{ display: 'flex', gap: 4, padding: '10px 0', whiteSpace: 'nowrap' }}>
            {CATS.map(c => (
              <button key={c.slug} onClick={() => setCategory_(c.slug)} style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '8px 16px', borderRadius: 30, border: 'none', cursor: 'pointer',
                fontSize: 13, fontWeight: 600, transition: 'all 0.2s', flexShrink: 0,
                background: category === c.slug
                  ? 'linear-gradient(135deg,#d97706,#f59e0b)'
                  : 'transparent',
                color: category === c.slug ? 'white' : '#6b7280',
                boxShadow: category === c.slug ? '0 2px 10px rgba(217,119,6,0.3)' : 'none',
              }}>
                <span style={{ fontSize: 15 }}>{c.emoji}</span>
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Sort + Count bar ── */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '20px 24px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 14, color: '#6b7280' }}>
            Showing <strong style={{ color: '#1a1a1a' }}>{products.length}</strong> of <strong style={{ color: '#1a1a1a' }}>{total}</strong> products
            {category && <span style={{ color: '#d97706', marginLeft: 6 }}>· {CATS.find(c=>c.slug===category)?.name}</span>}
            {search && <span style={{ color: '#d97706', marginLeft: 6 }}>· "{search}"</span>}
          </p>

          {/* Sort buttons */}
          <div style={{ display: 'flex', gap: 6 }}>
            {SORTS.map(s => (
              <button key={s.value} onClick={() => setSort_(s.value)} style={{
                padding: '7px 14px', borderRadius: 20, border: `1.5px solid ${sort === s.value ? '#d97706' : '#e5e7eb'}`,
                background: sort === s.value ? '#fef3c7' : 'white',
                color: sort === s.value ? '#d97706' : '#6b7280',
                fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s'
              }}>{s.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Products Grid ── */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '20px 24px 40px' }}>
        <ProductGrid products={products} loading={loading} />

        {/* Pagination */}
        {pages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 40 }}>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{
              padding: '8px 16px', borderRadius: 12, border: '1.5px solid #e5e7eb',
              background: 'white', color: '#6b7280', cursor: page === 1 ? 'not-allowed' : 'pointer',
              fontSize: 13, fontWeight: 600, opacity: page === 1 ? 0.4 : 1
            }}>← Prev</button>

            {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} style={{
                width: 40, height: 40, borderRadius: 12, border: '1.5px solid',
                borderColor: page === p ? '#d97706' : '#e5e7eb',
                background: page === p ? 'linear-gradient(135deg,#d97706,#f59e0b)' : 'white',
                color: page === p ? 'white' : '#6b7280',
                fontWeight: 700, fontSize: 14, cursor: 'pointer'
              }}>{p}</button>
            ))}

            <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} style={{
              padding: '8px 16px', borderRadius: 12, border: '1.5px solid #e5e7eb',
              background: 'white', color: '#6b7280', cursor: page === pages ? 'not-allowed' : 'pointer',
              fontSize: 13, fontWeight: 600, opacity: page === pages ? 0.4 : 1
            }}>Next →</button>
          </div>
        )}
      </div>
    </div>
  )
}
