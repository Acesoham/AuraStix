import { products } from '../data/products'
export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Elevate Your Space</h1>
          <p>Decorate with Trendy Stickers & Posters</p>
          <button className="cta-button">Shop Now</button>
        </div>
        <div className="hero-image" style={{ position: 'relative' }}>
          <div style={{ width: 600, maxWidth: '90vw', aspectRatio: '3 / 2', background: '#f5f1ed', border: '6px solid #d4c9be', borderRadius: 6, transform: 'rotate(-6deg)', boxShadow: '0 10px 30px rgba(0,0,0,0.25)', overflow: 'hidden' }}>
            <img src={products[0]?.image} alt={products[0]?.title || 'Featured Poster'} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="feature">
          <div className="feature-icon">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="1" y="3" width="15" height="13"></rect>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
              <circle cx="5.5" cy="18.5" r="2.5"></circle>
              <circle cx="18.5" cy="18.5" r="2.5"></circle>
            </svg>
          </div>
          <div className="feature-text">
            <h3>Free Shipping</h3>
            <p>On Orders Over $50</p>
          </div>
        </div>
        <div className="feature">
          <div className="feature-icon">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </div>
          <div className="feature-text">
            <h3>Hot New Arrivals</h3>
            <p>Check Out the Latest</p>
          </div>
        </div>
        <div className="feature">
          <div className="feature-icon">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
          </div>
          <div className="feature-text">
            <h3>24/7 Support</h3>
            <p>We're here to Help</p>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="best-sellers">
        <div className="section-header">
          <h2>Best Sellers</h2>
          <p>Top Picks Just For You</p>
        </div>
        <div className="products-grid">
          {products.slice(0, 4).map((p) => (
            <div key={p.id} className="product-card">
              <div className="product-image">
                <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="product-info">
                <h3>{p.title}</h3>
                <div className="product-price">₹{p.price}</div>
                <button className="add-to-cart">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offer */}
      <section className="special-offer">
        <div className="offer-content">
          <div className="offer-label">Special Offer</div>
          <div className="offer-title">Big Sale 30% Off</div>
          <div className="offer-subtitle">Limited Time Only</div>
          <button className="cta-button">Shop Now</button>
        </div>
        <div className="offer-images">
          {products.slice(0, 5).map((p) => (
            <div key={p.id} className="offer-card">
              <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
