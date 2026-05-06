import { useState } from 'react';
import { testimonials, stats } from '../data.js';
import './Testimonials.css';

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="testimonials-section">
      <div className="section-inner">
        {/* Stats row */}
        <div className="stats-row">
          {stats.map((s, i) => (
            <div key={i} className="stat-block">
              <span className="stat-icon">{s.icon}</span>
              <strong className="stat-value">{s.value}</strong>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="section-divider"></div>

        <div className="section-header">
          <div>
            <div className="section-tag">Testimonials</div>
            <h2 className="section-title">From Our <em>Travelers</em></h2>
          </div>
        </div>

        <div className="testimonials-layout">
          {/* Main testimonial */}
          <div className="testimonial-main">
            <div className="quote-mark">"</div>
            <blockquote className="testimonial-quote">
              {testimonials[active].quote}
            </blockquote>
            <div className="testimonial-author">
              <div className="testimonial-avatar">
                {testimonials[active].avatar}
              </div>
              <div>
                <div className="testimonial-name">{testimonials[active].name}</div>
                <div className="testimonial-origin">{testimonials[active].origin}</div>
                <div className="testimonial-trip">✈ {testimonials[active].trip}</div>
              </div>
              <div className="testimonial-stars">
                {'★'.repeat(testimonials[active].rating)}
              </div>
            </div>
          </div>

          {/* Selector tabs */}
          <div className="testimonial-tabs">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                className={`testimonial-tab ${i === active ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                <div className="tab-avatar">{t.avatar}</div>
                <div className="tab-info">
                  <div className="tab-name">{t.name}</div>
                  <div className="tab-trip">{t.trip}</div>
                </div>
                <div className="tab-arrow">→</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
