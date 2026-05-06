import { useState } from 'react';
import './Contact.css';

export default function Contact({ bookingDest, onClearBooking }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    destination: bookingDest?.name || '',
    dates: '',
    budget: '',
    interests: [],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [newsletter, setNewsletter] = useState('');
  const [nlDone, setNlDone] = useState(false);

  const interestOptions = ['Street Food', 'Fine Dining', 'Cooking Classes', 'Market Tours', 'Wine & Spirits', 'Vegan/Plant-based', 'Pastry & Bakery', 'Seafood'];

  const toggleInterest = (interest) => {
    setForm(f => ({
      ...f,
      interests: f.interests.includes(interest)
        ? f.interests.filter(x => x !== interest)
        : [...f.interests, interest],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitted(true);
    onClearBooking();
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">
        {/* Newsletter strip */}
        <div className="newsletter-strip">
          <div className="nl-content">
            <div className="nl-text">
              <h3>The Saveur Table</h3>
              <p>Weekly food dispatches from around the world. No spam, just stories.</p>
            </div>
            {nlDone ? (
              <div className="nl-success">✓ You're on the list! Check your inbox.</div>
            ) : (
              <form className="nl-form" onSubmit={e => { e.preventDefault(); if(newsletter) setNlDone(true); }}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={newsletter}
                  onChange={e => setNewsletter(e.target.value)}
                />
                <button type="submit">Subscribe</button>
              </form>
            )}
          </div>
        </div>

        {/* Main grid */}
        <div className="contact-grid">
          {/* Left: info */}
          <div className="contact-info">
            <div className="section-tag">Plan Your Journey</div>
            <h2 className="section-title" style={{ marginTop: '16px' }}>
              Let's Build Your <em>Dream</em> Food Trip
            </h2>
            <p className="section-subtitle" style={{ marginTop: '16px' }}>
              Our food travel specialists have eaten in every destination we offer.
              Tell us your dream, and we'll craft something extraordinary.
            </p>

            <div className="contact-features">
              {[
                { icon: '🗺️', title: 'Personalized Itineraries', desc: 'Every trip tailored to your tastes and pace' },
                { icon: '👨‍🍳', title: 'Local Expert Access', desc: 'Introductions to chefs, farmers, and artisans' },
                { icon: '🔒', title: 'Secure Booking', desc: 'Full payment protection and cancellation flexibility' },
                { icon: '📞', title: '24/7 Trip Support', desc: 'Your specialist available throughout your journey' },
              ].map(f => (
                <div key={f.title} className="contact-feature">
                  <span className="feature-icon">{f.icon}</span>
                  <div>
                    <div className="feature-title">{f.title}</div>
                    <div className="feature-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-social">
              <span className="social-label">Follow our food journeys</span>
              <div className="social-links">
                {['Instagram', 'YouTube', 'Substack', 'Pinterest'].map(s => (
                  <button key={s} className="social-btn">{s}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="success-screen">
                <span className="success-icon">🎉</span>
                <h3>Your Journey Begins!</h3>
                <p>We've received your request and a specialist will reach out within 24 hours with a personalized proposal.</p>
                <button className="btn-outline" onClick={() => setSubmitted(false)}>Submit Another Request</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                {bookingDest && (
                  <div className="booking-alert">
                    ✦ Planning a trip to <strong>{bookingDest.name}</strong>
                    <button type="button" className="booking-clear" onClick={onClearBooking}>✕</button>
                  </div>
                )}

                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input
                      type="text"
                      placeholder="Full name"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Dream Destination</label>
                    <input
                      type="text"
                      placeholder="Tokyo, Lyon, Oaxaca..."
                      value={form.destination}
                      onChange={e => setForm(f => ({ ...f, destination: e.target.value }))}
                    />
                  </div>
                  <div className="form-group">
                    <label>Travel Dates</label>
                    <input
                      type="text"
                      placeholder="e.g. June 2025, flexible"
                      value={form.dates}
                      onChange={e => setForm(f => ({ ...f, dates: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Budget per Person</label>
                  <div className="budget-options">
                    {['$1,000–$2,000', '$2,000–$4,000', '$4,000–$8,000', '$8,000+'].map(b => (
                      <button
                        type="button"
                        key={b}
                        className={`budget-btn ${form.budget === b ? 'active' : ''}`}
                        onClick={() => setForm(f => ({ ...f, budget: b }))}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Food Interests (select all that apply)</label>
                  <div className="interest-grid">
                    {interestOptions.map(opt => (
                      <button
                        type="button"
                        key={opt}
                        className={`interest-btn ${form.interests.includes(opt) ? 'active' : ''}`}
                        onClick={() => toggleInterest(opt)}
                      >
                        {form.interests.includes(opt) ? '✓ ' : ''}{opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Tell Us More</label>
                  <textarea
                    rows={4}
                    placeholder="Dietary requirements, dream experiences, special occasions..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  />
                </div>

                <button type="submit" className="btn-primary submit-btn">
                  Send My Request ✦
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
