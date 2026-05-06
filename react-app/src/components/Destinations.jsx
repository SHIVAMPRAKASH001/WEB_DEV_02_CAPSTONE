import { useState } from 'react';
import { destinations } from '../data.js';
import './Destinations.css';

const categories = ['All', 'Asia', 'Europe', 'Americas', 'Africa'];

export default function Destinations({ searchQuery, onBook }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [wishlist, setWishlist] = useState([]);
  const [selected, setSelected] = useState(null);

  const toggleWishlist = (id) => {
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  };

  const filtered = destinations
    .filter(d => {
      const matchCat = activeCategory === 'All' || d.category === activeCategory;
      const matchSearch = !searchQuery || 
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price') return a.price.length - b.price.length;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });

  return (
    <section id="destinations" className="destinations-section">
      <div className="section-inner">
        {/* Header */}
        <div className="section-header">
          <div>
            <div className="section-tag">Destinations</div>
            <h2 className="section-title">
              Where Will Your <em>Fork</em> Take You?
            </h2>
          </div>
          <p className="section-subtitle">
            Handpicked food destinations ranked by gastronomic significance, cultural depth, and sheer deliciousness.
          </p>
        </div>

        {/* Filters */}
        <div className="dest-filters">
          <div className="category-tabs">
            {categories.map(cat => (
              <button
                key={cat}
                className={`cat-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="sort-row">
            <label className="sort-label">Sort by:</label>
            <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="rating">Top Rated</option>
              <option value="price">Budget Friendly</option>
            </select>
          </div>
        </div>

        {/* Search result info */}
        {searchQuery && (
          <div className="search-result-info">
            <span>Showing results for "<strong>{searchQuery}</strong>" — {filtered.length} destination{filtered.length !== 1 ? 's' : ''} found</span>
          </div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="no-results">
            <span>🌍</span>
            <p>No destinations found. Try a different search or category.</p>
          </div>
        ) : (
          <div className="dest-grid">
            {filtered.map((dest, i) => (
              <article
                key={dest.id}
                className={`dest-card ${dest.featured ? 'featured' : ''}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {/* Card image area */}
                <div className="dest-img" style={{ background: dest.gradient }}>
                  <span className="dest-emoji">{dest.image}</span>
                  {dest.featured && <div className="featured-badge">✦ Featured</div>}
                  <button
                    className={`wishlist-btn ${wishlist.includes(dest.id) ? 'active' : ''}`}
                    onClick={() => toggleWishlist(dest.id)}
                    title={wishlist.includes(dest.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    {wishlist.includes(dest.id) ? '♥' : '♡'}
                  </button>
                  <div className="dest-cuisine-tag">{dest.cuisine}</div>
                </div>

                {/* Card body */}
                <div className="dest-body">
                  <div className="dest-meta">
                    <div className="dest-rating">
                      <span className="star">★</span>
                      <strong>{dest.rating}</strong>
                      <span className="reviews">({dest.reviews.toLocaleString()})</span>
                    </div>
                    <div className="dest-price">{dest.price}</div>
                  </div>

                  <h3 className="dest-name">{dest.name}</h3>
                  <p className="dest-tagline">{dest.tagline}</p>

                  <div className="dest-details">
                    <span>⏱ {dest.duration}</span>
                    <span>🌸 {dest.bestSeason}</span>
                  </div>

                  <div className="dest-dishes">
                    {dest.dishes.slice(0, 3).map(dish => (
                      <span key={dish} className="dish-tag">{dish}</span>
                    ))}
                    {dest.dishes.length > 3 && (
                      <span className="dish-tag more">+{dest.dishes.length - 3}</span>
                    )}
                  </div>

                  <div className="dest-actions">
                    <button className="btn-outline dest-learn" onClick={() => setSelected(dest)}>
                      Learn More
                    </button>
                    <button className="btn-primary dest-book" onClick={() => onBook(dest)}>
                      Book Trip →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Destination Detail Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-content dest-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-hero" style={{ background: selected.gradient }}>
              <span className="modal-emoji">{selected.image}</span>
              <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="modal-cuisine">{selected.cuisine} Cuisine</div>
              <h2 className="modal-title">{selected.name}</h2>
              <p className="modal-desc">{selected.description}</p>

              <div className="modal-grid">
                <div className="modal-info-box">
                  <span className="info-label">Duration</span>
                  <span className="info-value">{selected.duration}</span>
                </div>
                <div className="modal-info-box">
                  <span className="info-label">Best Season</span>
                  <span className="info-value">{selected.bestSeason}</span>
                </div>
                <div className="modal-info-box">
                  <span className="info-label">Price Range</span>
                  <span className="info-value">{selected.price}</span>
                </div>
                <div className="modal-info-box">
                  <span className="info-label">Rating</span>
                  <span className="info-value">★ {selected.rating}</span>
                </div>
              </div>

              <div className="modal-section">
                <h4>Must-Try Dishes</h4>
                <div className="modal-tags">
                  {selected.dishes.map(d => <span key={d} className="dish-tag">{d}</span>)}
                </div>
              </div>

              <div className="modal-section">
                <h4>Food Highlights</h4>
                <ul className="modal-highlights">
                  {selected.highlights.map(h => <li key={h}>{h}</li>)}
                </ul>
              </div>

              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => { onBook(selected); setSelected(null); }}>
                Book This Trip →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
