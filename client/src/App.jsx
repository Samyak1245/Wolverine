import { ArrowRight, Play } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroOrb from './components/HeroOrb';
import ServicesSection from './components/ServicesSection';
import IndustryShowcase from './components/IndustryShowcase';
import TeamSection from './components/TeamSection';
import LeadForm from './components/LeadForm';

const TICKER_ITEMS = [
  'Cafés & Bakeries',
  'Salons & Grooming Studios',
  'Medical & Pharmacy Stores',
  'Grocery & Kirana Shops',
  'QR Menus & Slot Booking',
  'Smart Inventory & Alerts',
  'Lead Gen & Loyalty',
  'Owner Profit Dashboards',
];

export default function App() {
  return (
    <div id="top">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="section-label">Software Studio for Local Businesses</span>
              <h1 className="hero-title">
                Smart software that turns <span className="gradient-text">local stores into digital powerhouses</span>
              </h1>
              <p className="hero-desc">
                TimeVariance builds custom websites, QR ordering &amp; booking tools, inventory alerts, and profit dashboards for cafés, salons, medical shops, and grocery stores.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">
                  Get a Free Store Demo <ArrowRight size={16} />
                </a>
                <a href="#industries" className="btn btn-ghost">
                  <Play size={15} /> Explore Solutions
                </a>
              </div>

              <div className="hero-metrics">
                <div>
                  <div className="metric-value">4+</div>
                  <div className="metric-label">Core Store Verticals</div>
                </div>
                <div>
                  <div className="metric-value">MERN</div>
                  <div className="metric-label">Full-Stack &amp; AI Ready</div>
                </div>
                <div>
                  <div className="metric-value">3</div>
                  <div className="metric-label">Dedicated Co-Founders</div>
                </div>
              </div>
            </div>

            <HeroOrb />
          </div>
        </section>

        {/* Smooth Scrolling Ticker */}
        <div className="ticker-wrap" aria-hidden="true">
          <div className="ticker-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="ticker-item">
                <span className="ticker-dot" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <ServicesSection />
        <IndustryShowcase />
        <TeamSection />
        <LeadForm />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong style={{ color: '#ffffff', fontFamily: 'var(--font-display)' }}>
              TimeVariance
            </strong>{' '}
            — Built by Samyak Pusate, Shamik Modak &amp; Shlok Bhoyar
          </div>
          <div>© {new Date().getFullYear()} TimeVariance. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
