import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const slides = [
  {
    title: 'Diamond Cake Shop',
    highlight: 'Ahmedabad\'s Best',
    sub: 'Handcrafted cakes, pastries & breads made fresh every morning with premium ingredients',
    img: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=1400&q=80',
    badge: '💎 Premium Quality',
    cta: '/products',
    ctaLabel: 'Order Now',
  },
  {
    title: 'Fresh Baked',
    highlight: 'Every Morning',
    sub: 'Located at Chamunda Char Rasta, Naroda Road, Ahmedabad. Visit us or order online!',
    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1400&q=80',
    badge: '🍞 Daily Fresh',
    cta: '/products',
    ctaLabel: 'Shop Now',
  },
  {
    title: 'Custom Cakes &',
    highlight: 'Sweet Treats',
    sub: 'Birthday cakes, pastries, cookies and more — made with love just for you',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1400&q=80',
    badge: '🎂 Custom Orders',
    cta: '/products',
    ctaLabel: 'Explore All',
  },
]

export default function HeroBanner() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c + 1) % slides.length), 4500)
    return () => clearInterval(timer)
  }, [])

  const s = slides[current]

  return (
    <div style={{ position: 'relative', height: 580, overflow: 'hidden' }}>
      {/* Background Images — preload all, show current */}
      {slides.map((sl, i) => (
        <div key={i} style={{
          position: 'absolute', inset: 0,
          opacity: i === current ? 1 : 0,
          transition: 'opacity 0.8s ease',
        }}>
          <img src={sl.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.05) 100%)'
          }} />
        </div>
      ))}

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2, height: '100%', display: 'flex', alignItems: 'center',
        padding: '0 48px', maxWidth: 1280, margin: '0 auto'
      }}>
        <div key={current} style={{ maxWidth: 560, animation: 'slideUp 0.6s ease' }}>
          <span style={{
            display: 'inline-block', background: 'rgba(245,158,11,0.9)', color: 'white',
            padding: '6px 18px', borderRadius: 30, fontSize: 13, fontWeight: 600,
            marginBottom: 18, letterSpacing: 0.5
          }}>{s.badge}</span>

          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontSize: 'clamp(36px, 5vw, 60px)',
            fontWeight: 800, color: 'white', lineHeight: 1.15, marginBottom: 16
          }}>
            {s.title}<br />
            <span style={{ color: '#fbbf24' }}>{s.highlight}</span>
          </h1>

          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 16, lineHeight: 1.7, marginBottom: 32, maxWidth: 440 }}>
            {s.sub}
          </p>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
            <Link to={s.cta} style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'linear-gradient(135deg, #d97706, #f59e0b)',
              color: 'white', padding: '14px 28px', borderRadius: 14,
              fontSize: 15, fontWeight: 700, textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(217,119,6,0.45)',
            }}>
              {s.ctaLabel} →
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', gap: 2 }}>
                {'⭐⭐⭐⭐⭐'.split('').map((star, i) => (
                  <span key={i} style={{ fontSize: 14 }}>⭐</span>
                ))}
              </div>
              <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>4.9 · 2,000+ reviews</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div style={{
        position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: 8, zIndex: 3
      }}>
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} style={{
            width: i === current ? 28 : 8, height: 8, borderRadius: 4, border: 'none', cursor: 'pointer',
            background: i === current ? '#f59e0b' : 'rgba(255,255,255,0.4)',
            transition: 'all 0.3s ease', padding: 0
          }} />
        ))}
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 640px) {
          .hero-content { padding: 0 24px !important; }
        }
      `}</style>
    </div>
  )
}
