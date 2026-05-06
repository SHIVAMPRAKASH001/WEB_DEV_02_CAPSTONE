import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar({ activeSection, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nav = ['Destinations', 'Experiences', 'Cuisine Guides', 'Blog'];

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <button className="nav-logo" onClick={() => scrollTo('hero')}>
          <span className="logo-icon">✦</span>
          <span className="logo-text">Saveur</span>
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {nav.map(item => (
            <button
              key={item}
              className="nav-link"
              onClick={() => scrollTo(item.toLowerCase().replace(' ', '-'))}
            >
              {item}
            </button>
          ))}
          <button className="btn-primary nav-cta" onClick={() => scrollTo('contact')}>
            Plan My Trip
          </button>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={menuOpen ? 'open' : ''}></span>
          <span className={menuOpen ? 'open' : ''}></span>
          <span className={menuOpen ? 'open' : ''}></span>
        </button>
      </div>
    </nav>
  );
}
