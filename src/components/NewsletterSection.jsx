import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SUB_STORAGE_KEY = 'hidden_atlas_newsletter_email';

export default function NewsletterSection({ variant = 'linen' }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState(() => {
    try {
      return window.localStorage.getItem(SUB_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = email.trim();

    if (!cleaned) {
      setError('Please enter your email address to receive the dispatch.');
      return;
    }

    if (!EMAIL_RE.test(cleaned)) {
      setError('That does not look like a valid email address. Please check and try again.');
      return;
    }

    setError('');
    setSubmittedEmail(cleaned);
    setEmail('');
    try {
      window.localStorage.setItem(SUB_STORAGE_KEY, cleaned);
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <section
      className={`newsletter-band newsletter-band--${variant}`}
      aria-labelledby="newsletter-heading"
    >
      <div className="container">
        <div className="newsletter-band__grid">
          <div className="newsletter-band__copy">
            <span className="eyebrow eyebrow--rule eyebrow--forest">Monthly Dispatch</span>
            <h2 id="newsletter-heading" className="newsletter-band__title">
              Letters from places that rarely make the itinerary.
            </h2>
            <p className="newsletter-band__desc">
              Once a month, we send one unhurried field note, three quiet coordinates, and a long
              essay worth reading over Sunday coffee. No algorithms, no sponsorships.
            </p>
          </div>

          <div className="newsletter-band__form-wrap">
            {submittedEmail ? (
              <div className="newsletter-success" role="status" aria-live="polite">
                <div className="newsletter-success__badge">
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                  <span>Subscribed to the Dispatch</span>
                </div>
                <p>
                  Issue No. 15 will arrive at <strong>{submittedEmail}</strong> at the turn of the
                  month.
                </p>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => {
                    setSubmittedEmail('');
                    try {
                      window.localStorage.removeItem(SUB_STORAGE_KEY);
                    } catch {
                      // Ignore
                    }
                  }}
                >
                  Use a different address
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="newsletter-form" noValidate>
                <label htmlFor="atlas-newsletter-email" className="newsletter-form__label">
                  Email Address
                </label>
                <div className="newsletter-form__row">
                  <input
                    id="atlas-newsletter-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="reader@domain.com"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'newsletter-error' : 'newsletter-hint'}
                    className={`newsletter-form__input ${error ? 'newsletter-form__input--error' : ''}`}
                  />
                  <button type="submit" className="btn newsletter-form__submit">
                    <span>Subscribe</span>
                    <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                  </button>
                </div>
                {error ? (
                  <p id="newsletter-error" className="form-error" role="alert">
                    {error}
                  </p>
                ) : (
                  <p id="newsletter-hint" className="newsletter-form__hint">
                    Twelve letters a year. Unsubscribe in a single click.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
