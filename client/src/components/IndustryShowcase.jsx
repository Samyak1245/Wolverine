import { useState } from 'react';
import { Coffee, Scissors, Pill, ShoppingBasket, CheckCircle2, ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../data/studioData';

const TAB_ICONS = {
  cafe: Coffee,
  salon: Scissors,
  medical: Pill,
  grocery: ShoppingBasket,
};

export default function IndustryShowcase() {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const current = INDUSTRIES.find((item) => item.id === activeId) || INDUSTRIES[0];

  return (
    <section id="industries" className="section" style={{ paddingTop: 24 }}>
      <div className="container">
        <span className="section-label">Tailored By Store Type</span>
        <h2 className="section-title">
          See how TimeVariance fits <span className="gradient-text">your business</span>
        </h2>
        <p className="section-subtitle">
          Select your store category below to preview the exact workflows and metrics we can set up for you.
        </p>

        <div className="industry-tabs" role="tablist" aria-label="Business Types">
          {INDUSTRIES.map((industry) => {
            const Icon = TAB_ICONS[industry.id] || Coffee;
            const isActive = industry.id === activeId;
            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveId(industry.id)}
              >
                <Icon size={16} />
                {industry.label}
              </button>
            );
          })}
        </div>

        <div className="industry-panel" role="tabpanel">
          <div>
            <span className="tag tag-cyan" style={{ marginBottom: 14, display: 'inline-block' }}>
              {current.label}
            </span>
            <h3 className="card-title" style={{ fontSize: '1.6rem', marginBottom: 12 }}>
              {current.headline}
            </h3>
            <p className="card-desc">{current.summary}</p>

            <ul className="feature-list">
              {current.bullets.map((bullet) => (
                <li key={bullet}>
                  <CheckCircle2 size={18} style={{ color: '#f84022', flexShrink: 0, marginTop: 2 }} />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="btn btn-primary">
              Request {current.label} Demo <ArrowRight size={16} />
            </a>
          </div>

          <div className="demo-mockup">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span style={{ fontWeight: 600, fontFamily: 'var(--font-display)' }}>{current.previewTitle}</span>
                <span className="tag tag-cyan">Interactive Preview</span>
              </div>

              <div style={{ display: 'grid', gap: 12 }}>
                {current.stats.map((stat) => (
                  <div key={stat.label} className="mockup-stat">
                    <span style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.9rem' }}>{stat.label}</span>
                    <strong style={{ color: '#f84022', fontFamily: 'var(--font-mono)' }}>
                      {stat.value}
                    </strong>
                  </div>
                ))}
              </div>
            </div>

            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-mono)' }}>
              * Sample metrics shown for demonstration. Every dashboard is customized around your actual store workflow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
