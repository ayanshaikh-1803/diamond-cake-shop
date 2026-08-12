import { Link } from 'react-router-dom'

const CATS = [
  { name: 'Bread',      emoji: '🍞', color: '#fef3c7', border: '#fde68a', slug: 'bread' },
  { name: 'Cakes',      emoji: '🎂', color: '#fce7f3', border: '#fbcfe8', slug: 'cakes' },
  { name: 'Cupcakes',   emoji: '🧁', color: '#ede9fe', border: '#ddd6fe', slug: 'cupcakes' },
  { name: 'Pastries',   emoji: '🥐', color: '#fff7ed', border: '#fed7aa', slug: 'pastries' },
  { name: 'Cookies',    emoji: '🍪', color: '#fef9c3', border: '#fef08a', slug: 'cookies' },
  { name: 'Donuts',     emoji: '🍩', color: '#fce7f3', border: '#f9a8d4', slug: 'donuts' },
  { name: 'Brownies',   emoji: '🍫', color: '#fef3c7', border: '#d97706', slug: 'brownies' },
  { name: 'Puffs',      emoji: '🥧', color: '#f0fdf4', border: '#bbf7d0', slug: 'puffs' },
  { name: 'Pizza Base', emoji: '🍕', color: '#fff1f2', border: '#fecdd3', slug: 'pizza-base' },
  { name: 'Baguette',   emoji: '🥖', color: '#fffbeb', border: '#fde68a', slug: 'baguette' },
]

export default function CategoryGrid() {
  return (
    <section style={{ padding: '64px 0', background: '#fffbf5' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <p style={{ color: '#d97706', fontWeight: 600, fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>
            What Are You Craving?
          </p>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(28px,4vw,40px)', fontWeight: 800, color: '#1a1a1a' }}>
            Browse Categories
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: 16
        }}>
          {CATS.map((cat) => (
            <Link key={cat.slug} to={`/products?category=${cat.slug}`}
              style={{ textDecoration: 'none' }}
            >
              <div
                style={{
                  background: cat.color, border: `2px solid ${cat.border}`,
                  borderRadius: 20, padding: '24px 12px', textAlign: 'center',
                  cursor: 'pointer', transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)'
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.12)'
                  e.currentTarget.style.background = 'white'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.background = cat.color
                }}
              >
                <div style={{ fontSize: 44, marginBottom: 10, lineHeight: 1 }}>{cat.emoji}</div>
                <p style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>{cat.name}</p>
              </div>
            </Link>
          ))}
        </div>

        <style>{`
          @media (max-width: 900px) {
            .cat-grid { grid-template-columns: repeat(4,1fr) !important; }
          }
          @media (max-width: 600px) {
            .cat-grid { grid-template-columns: repeat(3,1fr) !important; }
          }
          @media (max-width: 400px) {
            .cat-grid { grid-template-columns: repeat(2,1fr) !important; }
          }
        `}</style>
      </div>
    </section>
  )
}
