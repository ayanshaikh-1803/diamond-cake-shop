import { Link } from 'react-router-dom'

const offers = [
  {
    badge: 'Today\'s Special',
    title: 'Flat 20% Off',
    sub: 'On all cakes & cupcakes',
    code: 'CAKE20',
    bg: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
    emoji: '🎂',
    link: '/products',
  },
  {
    badge: 'Festival Offer',
    title: 'Combo Packs',
    sub: 'Starting at just ₹299',
    code: 'FEST30',
    bg: 'linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)',
    emoji: '🎉',
    link: '/products',
  },
  {
    badge: 'New Member',
    title: 'Welcome Gift',
    sub: '15% off on first order',
    code: 'WELCOME',
    bg: 'linear-gradient(135deg, #059669 0%, #34d399 100%)',
    emoji: '🥳',
    link: '/register',
  },
]

export default function OfferBanner() {
  return (
    <section style={{ padding: '0 0 56px', background: 'white' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {offers.map((o, i) => (
            <div key={i} style={{
              background: o.bg, borderRadius: 24, padding: '28px 28px 24px',
              color: 'white', position: 'relative', overflow: 'hidden',
            }}>
              {/* Big emoji background */}
              <div style={{
                position: 'absolute', right: -10, bottom: -10, fontSize: 90,
                opacity: 0.15, lineHeight: 1, pointerEvents: 'none',
              }}>{o.emoji}</div>

              <span style={{
                display: 'inline-block', background: 'rgba(255,255,255,0.2)',
                padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                marginBottom: 12, letterSpacing: 0.5
              }}>{o.badge}</span>

              <h3 style={{
                fontFamily: "'Playfair Display',serif", fontSize: 26, fontWeight: 800,
                marginBottom: 6, lineHeight: 1.2
              }}>{o.title}</h3>
              <p style={{ fontSize: 14, opacity: 0.9, marginBottom: 16 }}>{o.sub}</p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <code style={{
                  background: 'rgba(255,255,255,0.25)', padding: '6px 14px',
                  borderRadius: 8, fontSize: 13, fontWeight: 700, letterSpacing: 1,
                  border: '1px dashed rgba(255,255,255,0.5)'
                }}>{o.code}</code>
                <Link to={o.link} style={{
                  background: 'white', color: '#1a1a1a', padding: '7px 16px',
                  borderRadius: 10, fontSize: 13, fontWeight: 700, textDecoration: 'none',
                  display: 'inline-block',
                }}>Grab Offer →</Link>
              </div>
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 768px) {
            .offer-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  )
}
