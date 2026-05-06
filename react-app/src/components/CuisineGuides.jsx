import { cuisineGuides } from '../data.js';
import './CuisineGuides.css';

export default function CuisineGuides() {
  return (
    <section id="cuisine-guides" className="cuisine-section">
      <div className="cuisine-inner">
        <div className="section-header cuisine-header">
          <div>
            <div className="section-tag">Cuisine Guides</div>
            <h2 className="section-title">Deep Dives into <em>World</em> Cuisines</h2>
          </div>
          <p className="section-subtitle">
            From technique to history, from market maps to Michelin restaurants — our cuisine guides are written by food journalists and professional chefs.
          </p>
        </div>

        <div className="cuisine-grid">
          {cuisineGuides.map((guide, i) => (
            <div
              key={guide.id}
              className="cuisine-card"
              style={{ '--accent': guide.color, animationDelay: `${i * 0.1}s` }}
            >
              <div className="cuisine-icon-wrap">
                <span className="cuisine-icon">{guide.icon}</span>
                <div className="cuisine-glow" style={{ background: guide.color }}></div>
              </div>
              <div className="cuisine-body">
                <h3 className="cuisine-name">{guide.cuisine}</h3>
                <p className="cuisine-countries">📍 {guide.countries}</p>
                <p className="cuisine-desc">{guide.description}</p>
                <div className="cuisine-stats">
                  <div className="cuisine-stat">
                    <strong>{guide.dishes}</strong>
                    <span>Dishes</span>
                  </div>
                  <div className="cuisine-stat-div"></div>
                  <div className="cuisine-stat">
                    <strong>{guide.articles}</strong>
                    <span>Articles</span>
                  </div>
                </div>
                <button className="cuisine-explore-btn">
                  Explore Guide →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* World map flavor strip */}
        <div className="flavor-strip">
          <div className="flavor-content">
            <span className="flavor-label">Flavors of the World</span>
            {['🌶 Spicy', '🍋 Citrus', '🧄 Umami', '🍯 Sweet', '🧂 Savory', '🌿 Herbal', '🍄 Earthy', '🫙 Fermented', '☕ Bitter', '🥜 Nutty'].map(f => (
              <span key={f} className="flavor-chip">{f}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
