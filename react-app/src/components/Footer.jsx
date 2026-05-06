import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>✦</span> Saveur
            </div>
            <p className="footer-tagline">
              The world's finest food tourism platform. Discovering destinations one bite at a time since 2019.
            </p>
            <div className="footer-badges">
              <span>🏆 World's Best Food Travel Platform 2024</span>
              <span>✦ 4.9/5 Traveler Rating</span>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h4>Discover</h4>
              <ul>
                {['Destinations', 'Food Experiences', 'Cuisine Guides', 'Seasonal Tours', 'Group Travel', 'Luxury Packages'].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>
            <div className="footer-col">
              <h4>Learn</h4>
              <ul>
                {['Food Journal', 'Chef Interviews', 'Market Guides', 'Recipe Archive', 'Wine Notes', 'Travel Tips'].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                {['About Us', 'Our Chefs', 'Press', 'Careers', 'Partnerships', 'Contact'].map(l => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Saveur Food Tourism. All rights reserved.</p>
          <div className="footer-legal">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
              <a key={l} href="#">{l}</a>
            ))}
          </div>
          <div className="footer-langs">
            🌐 EN · FR · ES · JA · DE
          </div>
        </div>
      </div>
    </footer>
  );
}
