import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, Compass, Calendar, Mountain } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { destinations, getDestinationBySlug } from '../data/destinations';
import { stories } from '../data/stories';
import { useBookmarks } from '../context/BookmarksContext';
import DestinationCard from '../components/DestinationCard';
import NewsletterSection from '../components/NewsletterSection';

export default function DestinationDetailPage() {
  const { slug } = useParams();
  const destination = getDestinationBySlug(slug);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  useDocumentTitle(
    destination ? `${destination.name}, ${destination.country}` : 'Destination Not Found',
    destination ? destination.shortIntro : 'Explore hidden destinations on The Hidden Atlas.'
  );

  if (!destination) {
    return (
      <div className="page-transition page-offset">
        <div className="container" style={{ paddingBlock: '5rem', textAlign: 'center' }}>
          <span className="eyebrow">Coordinate Not Found</span>
          <h1 style={{ fontSize: 'var(--text-2xl)', marginBlock: '1rem' }}>
            This destination is not yet in our atlas.
          </h1>
          <p className="lead" style={{ marginInline: 'auto', marginBottom: '2rem', maxWidth: '46ch' }}>
            Explore our complete collection of documented quiet towns, coastlines, and mountain
            valleys.
          </p>
          <Link to="/discover" className="btn">
            Return to Discover
          </Link>
        </div>
      </div>
    );
  }

  const saved = isBookmarked(destination.slug);
  const relatedDestinations = destination.relatedSlugs
    .map((relSlug) => destinations.find((d) => d.slug === relSlug))
    .filter(Boolean);

  const companionStory = stories.find((s) => s.destinationSlug === destination.slug);

  return (
    <div className="page-transition">
      {/* LARGE EDITORIAL COVER PHOTOGRAPH */}
      <section className="dest-hero" aria-label={`${destination.name}, ${destination.country}`}>
        <div className="dest-hero__bg">
          <img src={destination.heroImage} alt={destination.imageAlt} />
          <div className="dest-hero__scrim" aria-hidden="true" />
        </div>

        <div className="dest-hero__inner">
          <div className="container">
            <Link to="/discover" className="dest-hero__breadcrumb">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to Discover</span>
            </Link>

            <div className="dest-hero__bottom">
              <div>
                <span className="eyebrow eyebrow--ivory">
                  {destination.region} · {destination.coordinates}
                </span>
                <h1 className="dest-hero__title">
                  {destination.name},{' '}
                  <span className="dest-hero__country">{destination.country}</span>
                </h1>
                <p className="dest-hero__intro">{destination.shortIntro}</p>
              </div>

              <button
                type="button"
                onClick={() => toggleBookmark(destination.slug)}
                className={`bookmark-btn ${saved ? 'bookmark-btn--saved' : ''}`}
                aria-pressed={saved}
              >
                <Bookmark
                  size={15}
                  strokeWidth={1.75}
                  fill={saved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>{saved ? 'Saved in Your Atlas' : 'Save Destination'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN EDITORIAL DOSSIER */}
      <section className="section">
        <div className="container">
          <div className="dest-dossier">
            {/* Left Editorial Narrative Column */}
            <div>
              {/* Why Visit? */}
              <div className="dest-section">
                <span className="eyebrow eyebrow--rule eyebrow--forest">01 · Perspective</span>
                <h2 className="dest-section__heading">Why visit?</h2>
                <div className="dest-section__text">
                  {destination.whyVisit.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Best Things to Explore */}
              <div className="dest-section">
                <span className="eyebrow eyebrow--rule eyebrow--forest">02 · Field Itinerary</span>
                <h2 className="dest-section__heading">Best things to explore</h2>
                <ol className="explore-list">
                  {destination.bestThingsToExplore.map((item, idx) => (
                    <li key={item.title} className="explore-list__item">
                      <span className="explore-list__num">0{idx + 1}</span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Secondary On-Location Photograph */}
              <figure className="dest-secondary-photo" style={{ marginInline: 0 }}>
                <div className="editorial-frame dest-secondary-photo__frame">
                  <img
                    src={destination.secondaryImage}
                    alt={destination.secondaryCaption}
                    loading="lazy"
                  />
                </div>
                <figcaption className="photo-credit">
                  {destination.secondaryCaption} — Photograph: {destination.secondaryCredit}
                </figcaption>
              </figure>

              {/* Local Culture & Food */}
              <div className="dest-section">
                <span className="eyebrow eyebrow--rule eyebrow--forest">03 · Table &amp; Craft</span>
                <h2 className="dest-section__heading">Local culture and food</h2>
                <div className="dest-section__text">
                  <p>{destination.cultureAndFood}</p>
                </div>
              </div>

              {/* Companion Journal Story Callout (if available) */}
              {companionStory && (
                <div
                  style={{
                    padding: '1.75rem',
                    border: '1px solid var(--rule-strong)',
                    background: 'var(--bg-linen)',
                  }}
                >
                  <span className="eyebrow eyebrow--forest">Companion Field Essay</span>
                  <h3 style={{ fontSize: '1.65rem', marginBlock: '0.55rem' }}>
                    {companionStory.title}
                  </h3>
                  <p style={{ color: 'var(--ink-slate)', marginBottom: '1.15rem', fontSize: '0.95rem' }}>
                    {companionStory.subtitle}
                  </p>
                  <Link to={`/stories/${companionStory.slug}`} className="text-link">
                    Read {companionStory.readTime} essay by {companionStory.author}
                  </Link>
                </div>
              )}
            </div>

            {/* Right Sticky Field Notes Sidebar */}
            <aside className="field-notes" aria-label="Practical field notes">
              <span className="eyebrow eyebrow--forest">Field Dossier</span>
              <h2 className="field-notes__title">Practical Notes</h2>

              <dl className="field-notes__dl">
                <div className="field-notes__row">
                  <dt>
                    <Compass size={12} style={{ verticalAlign: '-1px', marginRight: '5px' }} aria-hidden="true" />
                    Coordinates
                  </dt>
                  <dd className="meta-mono" style={{ color: 'var(--ink-charcoal)' }}>
                    {destination.coordinates}
                  </dd>
                </div>

                <div className="field-notes__row">
                  <dt>
                    <Mountain size={12} style={{ verticalAlign: '-1px', marginRight: '5px' }} aria-hidden="true" />
                    Region &amp; Elevation
                  </dt>
                  <dd>
                    {destination.region} ({destination.elevation})
                  </dd>
                </div>

                <div className="field-notes__row">
                  <dt>
                    <Calendar size={12} style={{ verticalAlign: '-1px', marginRight: '5px' }} aria-hidden="true" />
                    Best time to visit
                  </dt>
                  <dd>{destination.bestTimeToVisit}</dd>
                </div>

                <div className="field-notes__row">
                  <dt>Landscape Categories</dt>
                  <dd style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.35rem' }}>
                    {destination.categories.map((cat) => (
                      <Link
                        key={cat}
                        to={`/discover?category=${encodeURIComponent(cat)}`}
                        className="tag-chip"
                      >
                        {cat}
                      </Link>
                    ))}
                  </dd>
                </div>
              </dl>

              <div>
                <h3 style={{ fontSize: '1.25rem' }}>Travel tips</h3>
                <ul className="tips-list">
                  {destination.travelTips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>

              <p className="photo-credit" style={{ marginTop: '1.75rem' }}>
                Cover photograph: {destination.imageCredit}
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* RELATED DESTINATIONS */}
      {relatedDestinations.length > 0 && (
        <section className="section section--linen" aria-labelledby="related-dest-heading">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="eyebrow eyebrow--rule eyebrow--forest">Continue Exploring</span>
                <h2 id="related-dest-heading" className="section-header__title">
                  Related destinations
                </h2>
              </div>
              <Link to="/discover" className="text-link">
                Explore Full Atlas
              </Link>
            </div>

            <div className="related-grid">
              {relatedDestinations.map((rel) => (
                <DestinationCard key={rel.slug} destination={rel} variant="compact" />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection variant="ivory" />
    </div>
  );
}
