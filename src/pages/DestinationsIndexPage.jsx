import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { destinations } from '../data/destinations';
import { useBookmarks } from '../context/BookmarksContext';
import NewsletterSection from '../components/NewsletterSection';

export default function DestinationsIndexPage() {
  useDocumentTitle(
    'Destinations',
    'Complete editorial dossiers for every destination documented in The Hidden Atlas.'
  );

  const { isBookmarked, toggleBookmark } = useBookmarks();

  return (
    <div className="page-transition page-offset">
      <div className="container">
        <header className="page-intro">
          <div className="page-intro__grid">
            <div>
              <span className="eyebrow eyebrow--rule eyebrow--forest">
                Complete Index · {destinations.length} Places
              </span>
              <h1 className="page-intro__title">Destinations</h1>
            </div>
            <p className="page-intro__desc">
              Each destination guide is researched as a slow field dossier—covering architecture,
              local food, seasonal rhythms, and practical notes for arriving gently.
            </p>
          </div>
        </header>

        <section className="destinations-directory" aria-label="All destinations" style={{ paddingBottom: '4.5rem' }}>
          {destinations.map((dest, index) => {
            const saved = isBookmarked(dest.slug);
            return (
              <article
                key={dest.slug}
                className={`editorial-card directory-row ${index % 2 === 1 ? 'directory-row--reverse' : ''}`}
              >
                <div className="directory-row__media">
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="editorial-frame directory-row__frame"
                    aria-label={`Read full destination guide for ${dest.name}, ${dest.country}`}
                  >
                    <img src={dest.heroImage} alt={dest.imageAlt} loading="lazy" />
                  </Link>
                  <p className="photo-credit">Photograph: {dest.imageCredit}</p>
                </div>

                <div>
                  <div className="directory-row__meta">
                    <span className="meta-mono">0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span className="meta-mono">{dest.country}</span>
                    <span aria-hidden="true">·</span>
                    <span className="meta-mono">{dest.coordinates}</span>
                  </div>

                  <h2 className="directory-row__title">
                    <Link to={`/destinations/${dest.slug}`}>
                      {dest.name}, <em>{dest.country}</em>
                    </Link>
                  </h2>

                  <p className="directory-row__desc">{dest.shortIntro}</p>

                  <div className="directory-row__highlights">
                    {dest.categories.map((cat) => (
                      <span key={cat} className="tag-chip">
                        {cat}
                      </span>
                    ))}
                  </div>

                  <div className="directory-row__actions">
                    <Link to={`/destinations/${dest.slug}`} className="btn">
                      <span>Read Destination Dossier</span>
                      <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(dest.slug)}
                      className={`bookmark-btn ${saved ? 'bookmark-btn--saved' : ''}`}
                      aria-pressed={saved}
                    >
                      <Bookmark
                        size={14}
                        strokeWidth={1.75}
                        fill={saved ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                      <span>{saved ? 'Saved' : 'Save Place'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>

      <NewsletterSection variant="linen" />
    </div>
  );
}
