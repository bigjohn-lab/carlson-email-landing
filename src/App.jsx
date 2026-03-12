import React from 'react';
import './index.css';

// SVG Icons (lucide-react style icons)
const CarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>
  </svg>
);

const KeyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>
  </svg>
);

const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

function App() {
  return (
    <div className="app-wrapper">
      {/* Hero Section */}
      <header className="hero container animate-fade-in">
        <div className="hero-content">
          <div className="logo-container">
            <img src="/logo.png" alt="Big John Carlson Chevrolet" className="brand-logo" />
          </div>
          <p className="hero-subtitle delay-100">Elevate your drive. See our latest inventory and exclusive specials below.</p>
          <div className="hero-contact delay-200">
            <a href="tel:+19108435168" className="btn btn-outline" aria-label="Call Us Now">
              <PhoneIcon />
              <span style={{ marginLeft: '8px' }}>Call Us Now</span>
            </a>
          </div>
        </div>
      </header>

      <main className="container">
        {/* Quick Links */}
        <section className="quick-links animate-fade-in delay-200">
          <a href="https://www.carlsonchevrolet.com/new-inventory/index.htm" className="glass-panel link-card">
            <div className="icon-wrapper">
              <CarIcon />
            </div>
            <h2>New Vehicles</h2>
          </a>

          <a href="https://www.carlsoncustoms.net/used-inventory/index.htm?_cl=1rMQ5RNfCbR1ke1X91b286lB" className="glass-panel link-card">
            <div className="icon-wrapper">
              <KeyIcon />
            </div>
            <h2>High Quality Pre-Owned Vehicles</h2>
          </a>

          {/* Using SMS link as fallback. Replace this href with the texting app link/script later */}
          <a href="sms:9105863092" className="glass-panel link-card highlight-card">
            <div className="icon-wrapper">
              <SendIcon />
            </div>
            <h2>Text Us</h2>
            <p className="text-muted">Message us directly.</p>
          </a>
        </section>

        {/* Specials & Ads Grid */}
        <section className="specials-section animate-fade-in delay-300">
          <div className="section-header">
            <h2>Current Specials</h2>
            <p className="text-gold">Exclusive deals for our email subscribers</p>
          </div>

          <div className="promo-grid">
            {/* Promo 1 Placeholder */}
            <div className="glass-panel promo-card">
              <div className="promo-image-placeholder">
                <span className="placeholder-text">Ad/Special PNG Placeholder (e.g. 1080x1080)</span>
              </div>
              <div className="promo-content">
                <h3>New Vehicle Specials</h3>
                <p className="text-muted">Check out our latest offers on new models.</p>
                <a href="https://www.carlsonchevrolet.com/promotions/new/index.htm" className="btn btn-primary" style={{ marginTop: '16px', width: '100%', textDecoration: 'none' }}>View Offer</a>
              </div>
            </div>

            {/* Promo 2 Placeholder */}
            <div className="glass-panel promo-card">
              <div className="promo-image-placeholder">
                <span className="placeholder-text">Ad/Special PNG Placeholder (e.g. 1080x1080)</span>
              </div>
              <div className="promo-content">
                <h3>Service & Parts</h3>
                <p className="text-muted">Get 20% off your next oil change.</p>
                <a href="https://www.carlsonchevrolet.com/service/scheduler.htm" className="btn btn-primary" style={{ marginTop: '16px', width: '100%', textDecoration: 'none' }}>Schedule Service</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer container animate-fade-in delay-400">
        <p className="text-muted">© {new Date().getFullYear()} Carlson Chevrolet. All Rights Reserved.</p>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <span className="dot">•</span>
          <a href="#">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
