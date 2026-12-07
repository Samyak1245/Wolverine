import { GraduationCap, Github, Linkedin, Mail, Check } from 'lucide-react';
import { FOUNDERS } from '../data/studioData';

export default function TeamSection() {
  return (
    <section id="team" className="section">
      <div className="container">
        <span className="section-label">Meet The Founders</span>
        <h2 className="section-title">
          Three engineers building <span className="gradient-text">reliable tools for local commerce</span>
        </h2>
        <p className="section-subtitle">
          When you work with TimeVariance, you talk directly to the builders—covering data analytics, full-stack web apps, and backend automation under one roof.
        </p>

        <div className="team-banner">
          <GraduationCap size={20} style={{ color: '#f84022', flexShrink: 0 }} />
          <span>
            B.Tech in Computer Technology · <strong>Yeshwantrao Chavan College of Engineering (YCCE), Nagpur</strong> (Class of 2028)
          </span>
        </div>

        <div className="cards-grid-3">
          {FOUNDERS.map((founder) => (
            <article key={founder.name} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="founder-header">
                  <div className="avatar">{founder.initials}</div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', fontWeight: 700 }}>
                      {founder.name}
                    </h3>
                    <div className="founder-role">{founder.role}</div>
                  </div>
                </div>

                <p className="card-desc" style={{ marginBottom: 12 }}>
                  {founder.bio}
                </p>

                <ul className="founder-highlights">
                  {founder.highlights.map((point) => (
                    <li key={point}>
                      <Check size={15} style={{ color: '#f84022', flexShrink: 0, marginTop: 4 }} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="social-row">
                <a href={founder.github} target="_blank" rel="noreferrer" className="icon-link">
                  <Github size={14} /> GitHub
                </a>
                {founder.linkedin && (
                  <a href={founder.linkedin} target="_blank" rel="noreferrer" className="icon-link">
                    <Linkedin size={14} /> LinkedIn
                  </a>
                )}
                <a href={founder.email} className="icon-link">
                  <Mail size={14} /> Email
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
