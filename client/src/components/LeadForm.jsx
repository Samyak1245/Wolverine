import { useState } from 'react';
import { Send, MapPin, Clock, ShieldCheck } from 'lucide-react';

const INTEREST_OPTIONS = [
  'Digital Menu / Booking',
  'Billing & Inventory',
  'Lead Gen & Loyalty',
  'Analytics Dashboard',
  'Custom Website',
];

const INITIAL_FORM = {
  name: '',
  businessName: '',
  businessType: 'Cafe / Restaurant',
  phone: '',
  email: '',
  interestedIn: ['Digital Menu / Booking'],
  message: '',
};

export default function LeadForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const toggleInterest = (option) => {
    setForm((prev) => {
      const exists = prev.interestedIn.includes(option);
      return {
        ...prev,
        interestedIn: exists
          ? prev.interestedIn.filter((item) => item !== option)
          : [...prev.interestedIn, option],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Unable to submit right now.');
      }

      setStatus({
        type: 'success',
        text: `Thanks ${form.name}! Your inquiry for ${form.businessName} has been saved. Our team will reach out shortly.`,
      });
      setForm(INITIAL_FORM);
    } catch (error) {
      setStatus({
        type: 'error',
        text: error.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <span className="section-label">Start A Conversation</span>
        <h2 className="section-title">
          Ready to modernize your store? <span className="gradient-text">Let’s talk.</span>
        </h2>
        <p className="section-subtitle">
          Share what your business needs—whether it’s a quick prototype, a custom website, or a complete billing & customer workflow.
        </p>

        <div className="contact-grid">
          <div style={{ display: 'grid', gap: 18 }}>
            <div className="glass-card">
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 8 }}>
                <Clock size={18} style={{ color: '#f84022' }} />
                <strong style={{ fontFamily: 'var(--font-display)' }}>Fast Pilot Turnaround</strong>
              </div>
              <p className="card-desc" style={{ marginBottom: 0 }}>
                We start with a focused demo tailored to your shop so you can test it with real staff before committing.
              </p>
            </div>

            <div className="glass-card">
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 8 }}>
                <MapPin size={18} style={{ color: '#f84022' }} />
                <strong style={{ fontFamily: 'var(--font-display)' }}>Based in Nagpur, Building Everywhere</strong>
              </div>
              <p className="card-desc" style={{ marginBottom: 0 }}>
                Available for in-person store visits in Nagpur and remote onboarding across India.
              </p>
            </div>

            <div className="glass-card">
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 8 }}>
                <ShieldCheck size={18} style={{ color: '#f84022' }} />
                <strong style={{ fontFamily: 'var(--font-display)' }}>Built on Modern MERN Stack</strong>
              </div>
              <p className="card-desc" style={{ marginBottom: 0 }}>
                Clean, maintainable code with cloud-ready databases so your system grows smoothly as your business scales.
              </p>
            </div>
          </div>

          <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="lead-name">Your Name *</label>
                <input
                  id="lead-name"
                  type="text"
                  required
                  placeholder="e.g. Rohan Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="lead-business">Business / Store Name *</label>
                <input
                  id="lead-business"
                  type="text"
                  required
                  placeholder="e.g. Brew & Bean Cafe"
                  value={form.businessName}
                  onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="lead-type">Business Category</label>
                <select
                  id="lead-type"
                  value={form.businessType}
                  onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                >
                  <option value="Cafe / Restaurant">Cafe / Restaurant</option>
                  <option value="Salon / Spa">Salon / Spa</option>
                  <option value="Medical / Pharmacy">Medical / Pharmacy</option>
                  <option value="Grocery / Retail">Grocery / Retail</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="lead-phone">Phone / WhatsApp Number *</label>
                <input
                  id="lead-phone"
                  type="tel"
                  required
                  placeholder="+91 98XXXXXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="field full">
                <label htmlFor="lead-email">Email (Optional)</label>
                <input
                  id="lead-email"
                  type="email"
                  placeholder="owner@yourstore.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="field full">
                <label>What are you looking to build?</label>
                <div className="chip-group">
                  {INTEREST_OPTIONS.map((option) => {
                    const selected = form.interestedIn.includes(option);
                    return (
                      <button
                        key={option}
                        type="button"
                        className={`chip-toggle ${selected ? 'selected' : ''}`}
                        onClick={() => toggleInterest(option)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="field full">
                <label htmlFor="lead-message">Tell us briefly about your store or challenge</label>
                <textarea
                  id="lead-message"
                  rows={3}
                  placeholder="e.g. We want QR table ordering and a simple daily sales summary..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
            </div>

            {status.text && (
              <div className={`status-banner ${status.type === 'success' ? 'status-success' : 'status-error'}`}>
                {status.text}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
              style={{ width: '100%', marginTop: 20 }}
            >
              {submitting ? 'Sending Inquiry...' : 'Request Free Consultation'}
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
