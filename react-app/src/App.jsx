import { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Destinations from './components/Destinations.jsx';
import Experiences from './components/Experiences.jsx';
import CuisineGuides from './components/CuisineGuides.jsx';
import Blog from './components/Blog.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import './App.css';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [bookingDest, setBookingDest] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBook = (dest) => {
    setBookingDest(dest);
    showToast(`✓ Planning trip to ${dest.name}`);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

  const clearBooking = () => setBookingDest(null);

  // Scroll-triggered animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.observe-animate').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Navbar />
      <Hero onSearch={handleSearch} />
      <Destinations searchQuery={searchQuery} onBook={handleBook} />
      <Experiences onBook={handleBook} />
      <CuisineGuides />
      <Blog />
      <Testimonials />
      <Contact bookingDest={bookingDest} onClearBooking={clearBooking} />
      <Footer />

      {/* Toast */}
      {toast && (
        <div className="toast">{toast}</div>
      )}

      {/* Back to top */}
      <BackToTop />
    </div>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      className={`back-to-top ${visible ? 'visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      title="Back to top"
    >
      ↑
    </button>
  );
}
