import { useState } from 'react';
import { ArrowUpRight, Check, Mail, Send } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const SOCIAL_LINKS = [
  { label: 'Instagram — @thehiddenatlas.journal', href: 'https://instagram.com' },
  { label: 'Are.na — Field Research Channels', href: 'https://are.na' },
  { label: 'Substack — Monthly Print Notes', href: 'https://substack.com' },
  { label: 'Pinterest — Architectural Archives', href: 'https://pinterest.com' },
];

export default function ContactPage() {
  useDocumentTitle(
    'Contact',
    'Write to the editors of The Hidden Atlas with story pitches, overlooked destinations, or studio inquiries.'
  );

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const validate = (form) => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please share your name (at least 2 characters).';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_RE.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please include a short subject line.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message = 'Please write a message of at least 15 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <div className="page-transition page-offset">
      <div className="container" style={{ paddingBottom: 'clamp(4.5rem, 8vw, 7.5rem)' }}>
        <header className="page-intro">
          <div className="page-intro__grid">
            <div>
              <span className="eyebrow eyebrow--rule eyebrow--forest">Editorial Desk</span>
              <h1 className="page-intro__title">Correspondence</h1>
            </div>
            <p className="page-intro__desc">
              Know an overlooked valley, a local artisan worth documenting, or an essay idea? Write
              to our editorial studio—we read every note carefully.
            </p>
          </div>
        </header>

        <div className="contact-layout">
          {/* Left Column: Studio Info & Social Links */}
          <aside className="contact-info">
            <div className="contact-info__block" style={{ borderTop: 0, paddingTop: 0 }}>
              <span className="eyebrow eyebrow--forest">Direct Desk</span>
              <h2 style={{ marginTop: '0.5rem' }}>Editorial &amp; Submissions</h2>
              <p>
                We welcome thoughtful pitches for long-form travel essays, documentary photo series,
                and seasonal corrections to existing destination dossiers.
              </p>
              <p style={{ marginTop: '0.9rem' }}>
                <a
                  href="mailto:editors@thehiddenatlas.journal"
                  className="text-link"
                  style={{ textTransform: 'none', letterSpacing: '0.01em' }}
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>editors@thehiddenatlas.journal</span>
                </a>
              </p>
            </div>

            <div className="contact-info__block">
              <h2>Publishing Cadence</h2>
              <p>
                New destination dossiers and visual dispatches are published monthly. Please allow
                five to seven working days for our editors to reply to correspondence.
              </p>
            </div>

            <div className="contact-info__block">
              <h2>Follow the Journal</h2>
              <p>Visual field notes, reading lists, and behind-the-scenes archival research.</p>
              <ul className="social-links">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      <span>{item.label}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Right Column: Validated Contact Form */}
          <section className="contact-form-card" aria-label="Send a message to The Hidden Atlas">
            {submitted ? (
              <div className="contact-success" role="status" aria-live="polite">
                <div className="newsletter-success__badge">
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                  <span>Message Received</span>
                </div>
                <h2>Thank you, {submitted.name}.</h2>
                <p style={{ color: 'var(--ink-slate)', lineHeight: 1.7 }}>
                  Your note regarding <strong>“{submitted.subject}”</strong> has been logged for our
                  editorial desk. If a reply is needed, we will write back to{' '}
                  <strong>{submitted.email}</strong>.
                </p>
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => setSubmitted(null)}
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="form-row-two">
                  <div className="field-group">
                    <label htmlFor="contact-name" className="field-label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`field-input ${errors.name ? 'field-input--error' : ''}`}
                    />
                    {errors.name && (
                      <p id="error-name" className="form-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-email" className="field-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange}
                      placeholder="name@domain.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`field-input ${errors.email ? 'field-input--error' : ''}`}
                    />
                    {errors.email && (
                      <p id="error-email" className="form-error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-subject" className="field-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={handleChange}
                    placeholder="Story pitch, destination suggestion, or general inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    className={`field-input ${errors.subject ? 'field-input--error' : ''}`}
                  />
                  {errors.subject && (
                    <p id="error-subject" className="form-error" role="alert">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="field-group">
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={values.message}
                    onChange={handleChange}
                    placeholder="Tell us about the place, story, or question on your mind..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`field-textarea ${errors.message ? 'field-input--error' : ''}`}
                  />
                  {errors.message && (
                    <p id="error-message" className="form-error" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginTop: '0.35rem' }}>
                  <p className="meta-mono">All fields required</p>
                  <button type="submit" className="btn">
                    <Send size={14} strokeWidth={1.7} aria-hidden="true" />
                    <span>Send Correspondence</span>
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
