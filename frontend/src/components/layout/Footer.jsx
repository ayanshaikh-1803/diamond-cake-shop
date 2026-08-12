import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: '#111827', color: '#d1d5db', paddingTop: 64, paddingBottom: 32 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: 48, marginBottom: 48 }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 42, height: 42, background: 'linear-gradient(135deg,#d97706,#f59e0b)',
                borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22
              }}>💎</div>
              <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, fontWeight: 800, color: 'white' }}>Diamond Cake Shop</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.8, color: '#9ca3af', marginBottom: 20, maxWidth: 260 }}>
              Freshly baked cakes, pastries & breads made with love every single day. Quality ingredients, timeless taste.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {['📘','📸','🐦','💬'].map((icon, i) => (
                <a key={i} href="#" style={{
                  width: 38, height: 38, background: '#1f2937', borderRadius: 10,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', fontSize: 16
                }}
                  onMouseEnter={e => e.currentTarget.style.background = '#d97706'}
                  onMouseLeave={e => e.currentTarget.style.background = '#1f2937'}
                >{icon}</a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[['/', 'Home'], ['/products', 'Shop All'], ['/categories', 'Categories'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} style={{ color: '#9ca3af', textDecoration: 'none', fontSize: 14 }}
                    onMouseEnter={e => e.target.style.color = '#f59e0b'}
                    onMouseLeave={e => e.target.style.color = '#9ca3af'}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Categories</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[['🎂 Cakes','cakes'],['🍞 Bread','bread'],['🧁 Cupcakes','cupcakes'],['🍪 Cookies','cookies'],['🍩 Donuts','donuts']].map(([label, slug]) => (
                <li key={slug}>
                  <Link to={`/products?category=${slug}`} style={{ color: '#9ca3af', textDecoration: 'none', fontSize: 14 }}
                    onMouseEnter={e => e.target.style.color = '#f59e0b'}
                    onMouseLeave={e => e.target.style.color = '#9ca3af'}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['📍', 'Chamunda Char Rasta, Naroda Road, Ahmedabad — 382345'],
                ['📞', '+91 70163 73027'],
                ['✉️', 'ayanshaikh0628l@gmail.com'],
                ['⏰', 'Mon–Sun: 7 AM – 9 PM'],
              ].map(([icon, text]) => (
                <div key={text} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 15, marginTop: 1 }}>{icon}</span>
                  <span style={{ fontSize: 13, color: '#9ca3af', lineHeight: 1.6 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid #1f2937', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 13, color: '#6b7280' }}>© 2024 Diamond Cake Shop. All rights reserved. Made with ❤️</p>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy','Terms of Service','Sitemap'].map(l => (
              <a key={l} href="#" style={{ fontSize: 13, color: '#6b7280', textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = '#f59e0b'}
                onMouseLeave={e => e.target.style.color = '#6b7280'}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
