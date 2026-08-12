import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchFeatured, fetchBestSellers, fetchNewArrivals } from '../store/slices/productSlice'
import HeroBanner   from '../components/home/HeroBanner'
import CategoryGrid from '../components/home/CategoryGrid'
import OfferBanner  from '../components/home/OfferBanner'
import ProductGrid  from '../components/product/ProductGrid'
import { Link }     from 'react-router-dom'

const reviews = [
  { name: 'Priya Sharma',  rating: 5, text: 'The chocolate cake was absolutely divine! Delivered fresh and on time.', img: 'https://i.pravatar.cc/60?img=1' },
  { name: 'Rahul Mehta',   rating: 5, text: 'Best croissants in the city. I order every single week!',              img: 'https://i.pravatar.cc/60?img=2' },
  { name: 'Sneha Verma',   rating: 5, text: 'Amazing quality brownies. Loved every bite. Will order again!',        img: 'https://i.pravatar.cc/60?img=3' },
  { name: 'Arjun Kapoor',  rating: 4, text: 'Fresh sourdough delivered to my door. Tastes just like the bakery!',  img: 'https://i.pravatar.cc/60?img=4' },
]

function SectionHeader({ tag, title, sub }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 40 }}>
      {tag && <p style={{ color: '#d97706', fontWeight: 600, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>{tag}</p>}
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(28px,4vw,40px)', fontWeight: 800, color: '#1a1a1a', marginBottom: 8 }}>{title}</h2>
      {sub && <p style={{ color: '#6b7280', fontSize: 15 }}>{sub}</p>}
    </div>
  )
}

export default function HomePage() {
  const dispatch = useDispatch()
  const { featured, bestSellers, newArrivals } = useSelector(s => s.product)

  useEffect(() => {
    dispatch(fetchFeatured())
    dispatch(fetchBestSellers())
    dispatch(fetchNewArrivals())
  }, [dispatch])

  return (
    <div>
      <HeroBanner />
      <CategoryGrid />

      {/* Offers */}
      <section style={{ padding: '56px 0 0', background: 'white' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <SectionHeader tag="Limited Time" title="Hot Deals & Offers 🔥" sub="Use these codes at checkout to save big" />
        </div>
        <OfferBanner />
      </section>

      {/* Featured */}
      {featured?.length > 0 && (
        <section style={{ padding: '56px 0', background: '#fffbf5' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
            <SectionHeader tag="Handpicked" title="Featured Products ⭐" sub="Our most loved items, freshly baked" />
            <ProductGrid products={featured} />
            <div style={{ textAlign: 'center', marginTop: 36 }}>
              <Link to="/products" style={{
                display: 'inline-block', padding: '13px 32px', borderRadius: 14,
                border: '2px solid #d97706', color: '#d97706', fontWeight: 700,
                textDecoration: 'none', fontSize: 14,
              }}>View All Products →</Link>
            </div>
          </div>
        </section>
      )}

      {/* Best Sellers */}
      {bestSellers?.length > 0 && (
        <section style={{ padding: '56px 0', background: 'white' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
            <SectionHeader tag="Customer Favourites" title="🏆 Best Sellers" sub="Products that our customers keep coming back for" />
            <ProductGrid products={bestSellers} />
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newArrivals?.length > 0 && (
        <section style={{ padding: '56px 0', background: '#fffbf5' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
            <SectionHeader tag="Just Launched" title="✨ New Arrivals" sub="Fresh additions to our bakery menu" />
            <ProductGrid products={newArrivals} />
          </div>
        </section>
      )}

      {/* About */}
      <section style={{ padding: '80px 0', background: 'white' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700&q=80"
                alt="Our Bakery"
                style={{ width: '100%', height: 420, objectFit: 'cover', borderRadius: 28, boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}
              />
              <div style={{
                position: 'absolute', bottom: -20, right: -20, background: 'linear-gradient(135deg,#d97706,#f59e0b)',
                color: 'white', padding: '20px 24px', borderRadius: 20, boxShadow: '0 8px 24px rgba(217,119,6,0.4)',
                textAlign: 'center'
              }}>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 36, fontWeight: 800, lineHeight: 1 }}>10+</div>
                <div style={{ fontSize: 12, opacity: 0.9, marginTop: 4 }}>Years of Baking</div>
              </div>
            </div>

            <div>
              <p style={{ color: '#d97706', fontWeight: 600, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Our Story</p>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(28px,3.5vw,42px)', fontWeight: 800, color: '#1a1a1a', lineHeight: 1.2, marginBottom: 20 }}>
                Baking Dreams<br />Since Day One
              </h2>
              <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: 16, fontSize: 15 }}>
                Diamond Cake Shop is Ahmedabad's favourite bakery, located at Chamunda Char Rasta, Naroda Road. We bake fresh every morning with premium ingredients and lots of love.
              </p>
              <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: 32, fontSize: 15 }}>
                From birthday cakes to daily bread — every bite is crafted to perfection, just for you.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginBottom: 36 }}>
                {[['50+','Products'],['10k+','Customers'],['100%','Fresh Daily']].map(([n,l]) => (
                  <div key={l} style={{ textAlign: 'center', padding: '16px', background: '#fef9f0', borderRadius: 16, border: '1px solid #fde68a' }}>
                    <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 800, color: '#d97706' }}>{n}</div>
                    <div style={{ fontSize: 12, color: '#6b7280', marginTop: 4 }}>{l}</div>
                  </div>
                ))}
              </div>
              <Link to="/about" style={{
                display: 'inline-block', background: 'linear-gradient(135deg,#d97706,#f59e0b)',
                color: 'white', padding: '13px 28px', borderRadius: 14,
                textDecoration: 'none', fontWeight: 700, fontSize: 14,
                boxShadow: '0 4px 16px rgba(217,119,6,0.35)'
              }}>Learn More About Us →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section style={{ padding: '72px 0', background: '#fffbf5' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <SectionHeader tag="Social Proof" title="What Customers Say 💬" sub="Over 2,000 happy reviews and counting" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}>
            {reviews.map((r, i) => (
              <div key={i} style={{
                background: 'white', borderRadius: 20, padding: '24px',
                border: '1px solid #f3e8d0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)'
              }}>
                <div style={{ color: '#f59e0b', fontSize: 18, marginBottom: 12 }}>{'★'.repeat(r.rating)}</div>
                <p style={{ color: '#4b5563', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>"{r.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <img src={r.img} alt={r.name} style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 14, color: '#1a1a1a' }}>{r.name}</p>
                    <p style={{ fontSize: 12, color: '#9ca3af' }}>Verified Customer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{
        padding: '72px 24px',
        background: 'linear-gradient(135deg, #92400e 0%, #d97706 50%, #f59e0b 100%)',
        textAlign: 'center'
      }}>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>
          Ahmedabad's Favourite Bakery
        </p>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(28px,4vw,48px)', fontWeight: 800, color: 'white', marginBottom: 16 }}>
          Diamond Cake Shop 💎
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 16, marginBottom: 36, maxWidth: 500, margin: '0 auto 36px' }}>
          Chamunda Char Rasta, Naroda Road, Ahmedabad · +91 70163 73027
        </p>
        <Link to="/products" style={{
          display: 'inline-block', background: 'white', color: '#d97706',
          padding: '15px 36px', borderRadius: 16, fontWeight: 800,
          textDecoration: 'none', fontSize: 15, boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
        }}>Order Now →</Link>
      </section>
    </div>
  )
}
