import { useState } from 'react';
import { experiences } from '../data.js';
import './Experiences.css';

const expTypes = ['All', 'Cooking Class', 'Market Tour', 'Wine Tour', 'Street Food', 'Farm-to-Table', 'Chocolate Tour'];

export default function Experiences({ onBook }) {
  const [activeType, setActiveType] = useState('All');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const filtered = experiences.filter(e =>
    activeType === 'All' || e.type === activeType
  );

  const addToCart = (exp) => {
    setCart(c => c.find(x => x.id === exp.id) ? c : [...c, exp]);
  };

  const removeFromCart = (id) => setCart(c => c.filter(x => x.id !== id));

  const total = cart.reduce((s, e) => s + e.price, 0);

  return (
    <section id="experiences" className="exp-section">
      <div className="exp-bg-accent"></div>
      <div className="section-inner">
        <div className="section-header">
          <div>
            <div className="section-tag">Curated Experiences</div>
            <h2 className="section-title">Hands-On <em>Food</em> Adventures</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '16px' }}>
            <p className="section-subtitle">
              Cook, taste, harvest, and explore alongside local food artisans and experts.
            </p>
            {cart.length > 0 && (
              <button className="cart-btn" onClick={() => setShowCart(true)}>
                🛒 <span>{cart.length}</span>
              </button>
            )}
          </div>
        </div>

        {/* Type filter */}
        <div className="exp-filters">
          {expTypes.map(t => (
            <button
              key={t}
              className={`exp-tab ${activeType === t ? 'active' : ''}`}
              onClick={() => setActiveType(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="exp-grid">
          {filtered.map((exp, i) => (
            <article key={exp.id} className="exp-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="exp-icon-area">
                <span className="exp-icon">{exp.icon}</span>
                <span className="exp-type-badge">{exp.type}</span>
              </div>
              <div className="exp-body">
                <div className="exp-header-row">
                  <h3 className="exp-title">{exp.title}</h3>
                  <div className="exp-price">${exp.price}</div>
                </div>
                <div className="exp-location">📍 {exp.location}</div>
                <p className="exp-desc">{exp.description}</p>

                <div className="exp-meta">
                  <span>⏱ {exp.duration}</span>
                  <span>👥 Max {exp.maxGuests}</span>
                  <span>★ {exp.rating}</span>
                  <span className={`exp-diff ${exp.difficulty.toLowerCase()}`}>{exp.difficulty}</span>
                </div>

                <div className="exp-tags">
                  {exp.tags.map(t => (
                    <span key={t} className="exp-tag">{t}</span>
                  ))}
                </div>

                <button
                  className={`exp-add-btn ${cart.find(x => x.id === exp.id) ? 'added' : ''}`}
                  onClick={() => cart.find(x => x.id === exp.id) ? removeFromCart(exp.id) : addToCart(exp)}
                >
                  {cart.find(x => x.id === exp.id) ? '✓ Added to Trip' : '+ Add to Trip'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Cart Modal */}
      {showCart && (
        <div className="modal-overlay" onClick={() => setShowCart(false)}>
          <div className="modal-content cart-modal" onClick={e => e.stopPropagation()}>
            <div className="cart-header">
              <h3>Your Trip Cart</h3>
              <button className="modal-close-btn" onClick={() => setShowCart(false)}>✕</button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '32px 0' }}>No experiences added yet.</p>
              ) : cart.map(exp => (
                <div key={exp.id} className="cart-item">
                  <span className="cart-item-icon">{exp.icon}</span>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{exp.title}</div>
                    <div className="cart-item-loc">{exp.location}</div>
                  </div>
                  <div className="cart-item-price">${exp.price}</div>
                  <button className="cart-remove" onClick={() => removeFromCart(exp.id)}>✕</button>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total</span>
                  <strong>${total}</strong>
                </div>
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
                  onClick={() => { onBook({ name: 'Selected Experiences', price: total }); setShowCart(false); }}>
                  Book All Experiences →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
