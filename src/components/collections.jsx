import { products } from '../data/products'

export default function Collections() {
  return (
    <section className="best-sellers" style={{ paddingTop: '4rem' }}>
      <div className="section-header">
        <h2>Collections</h2>
        <p>Explore curated themes and series.</p>
      </div>
      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <div className="product-image">
              <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div className="product-info">
              <h3>{p.title}</h3>
              <div className="product-price">₹{p.price}</div>
              <button className="add-to-cart">View Collection</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
