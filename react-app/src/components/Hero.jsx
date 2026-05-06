import { useState, useEffect } from 'react';
import './Hero.css';

const heroSlides = [
  { emoji: "🍜", title: "Taste the World", sub: "Tokyo", color: "#e94560" },
  { emoji: "🥐", title: "Eat Like a Local", sub: "Lyon", color: "#f5c842" },
  { emoji: "🌮", title: "Follow the Flavor", sub: "Oaxaca", color: "#40c4aa" },
  { emoji: "🍕", title: "Stories on Every Plate", sub: "Naples", color: "#ffd700" },
];

export default function Hero({ onSearch }) {
  const [slide, setSlide] = useState(0);
  const [query, setQuery] = useState('');
  const [inputFocus, setInputFocus] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 4000);
    return () => clearInterval(t);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  const quickLinks = ['Japan', 'Italy', 'Mexico', 'France', 'Thailand'];

  return (
    <section id="hero" className="hero">
      {/* Background */}
      <div className="hero-bg">
        <div className="hero-mesh"></div>
        <div className="hero-grain"></div>
      </div>

      {/* Floating food emojis */}
      <div className="hero-floats" aria-hidden="true">
        {['🍣', '🥘', '🍷', '🫒', '🧆', '🍮', '🌶️', '🫁'].map((e, i) => (
          <span key={i} className="float-emoji" style={{ '--delay': `${i * 0.7}s`, '--x': `${10 + i * 11}%`, '--dur': `${3 + i * 0.4}s` }}>
            {e}
          </span>
        ))}
      </div>

      <div className="hero-inner">
        <div className="hero-content animate-fade-up">
          {/* Tag */}
          <div className="hero-tag">
            <span className="tag-dot"></span>
            <span>Currently in</span>
            <span className="tag-location" style={{ color: heroSlides[slide].color }}>
              {heroSlides[slide].sub}
            </span>
          </div>

          {/* Headline */}
          <h1 className="hero-title">
            <span className="hero-title-line">The World's</span>
            <span className="hero-title-em">
              <em>Greatest</em>
            </span>
            <span className="hero-title-line">Food Journeys</span>
          </h1>

          <p className="hero-subtitle animate-fade-up-delay-2">
            Discover destinations through their cuisine. Curated food tours, market experiences,
            and gastronomic adventures in 140+ countries.
          </p>

          {/* Search bar */}
          <form className={`hero-search animate-fade-up-delay-3 ${inputFocus ? 'focused' : ''}`} onSubmit={handleSearch}>
            <div className="search-icon">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search destinations, cuisines, experiences..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              onFocus={() => setInputFocus(true)}
              onBlur={() => setInputFocus(false)}
            />
            <button type="submit" className="search-btn">Explore</button>
          </form>

          {/* Quick links */}
          <div className="hero-quick animate-fade-up-delay-4">
            <span className="quick-label">Popular:</span>
            {quickLinks.map(link => (
              <button key={link} className="quick-link" onClick={() => onSearch(link)}>
                {link}
              </button>
            ))}
          </div>
        </div>

        {/* Hero visual panel */}
        <div className="hero-visual animate-fade-up-delay-2">
          <div className="hero-card-main">
            <div className="hero-emoji-display" style={{ '--accent': heroSlides[slide].color }}>
              {heroSlides[slide].emoji}
            </div>
            <div className="hero-slide-info">
              <p className="slide-city">{heroSlides[slide].sub}</p>
              <p className="slide-tagline">{heroSlides[slide].title}</p>
            </div>
          </div>

          {/* Stats mini */}
          <div className="hero-stats">
            <div className="hero-stat"><strong>140+</strong><span>Countries</span></div>
            <div className="hero-stat-div"></div>
            <div className="hero-stat"><strong>2,400+</strong><span>Experiences</span></div>
            <div className="hero-stat-div"></div>
            <div className="hero-stat"><strong>85K+</strong><span>Travelers</span></div>
          </div>

          {/* Slide dots */}
          <div className="hero-dots">
            {heroSlides.map((_, i) => (
              <button key={i} className={`dot ${i === slide ? 'active' : ''}`} onClick={() => setSlide(i)} />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-line"></div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
