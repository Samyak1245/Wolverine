import { QrCode, PackageCheck, MessageSquareHeart, BarChart3 } from 'lucide-react';
import { SERVICES } from '../data/studioData';

const ICON_MAP = {
  storefronts: QrCode,
  inventory: PackageCheck,
  leadgen: MessageSquareHeart,
  analytics: BarChart3,
};

export default function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="container">
        <span className="section-label">What We Build · Demo Services</span>
        <h2 className="section-title">
          Practical software designed to <span className="gradient-text">bring you more customers</span>
        </h2>
        <p className="section-subtitle">
          We craft lightweight, easy-to-use digital tools tailored for neighborhood businesses—helping you cut manual work and turn first-time visitors into loyal regulars.
        </p>

        <div className="cards-grid-2">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.id] || QrCode;
            return (
              <article key={service.id} className="glass-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <div className="card-icon" style={{ marginBottom: 0 }}>
                    <Icon size={22} />
                  </div>
                  <span className="tag tag-cyan">{service.badge}</span>
                </div>
                <h3 className="card-title">{service.title}</h3>
                <p className="card-desc">{service.description}</p>
                <div className="tag-row">
                  {service.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
