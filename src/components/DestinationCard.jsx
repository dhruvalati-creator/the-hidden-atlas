import { Link } from 'react-router-dom';
import { Bookmark, ArrowUpRight } from 'lucide-react';
import { useBookmarks } from '../context/BookmarksContext';

export default function DestinationCard({ destination, variant = 'standard', indexLabel }) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked(destination.slug);

  const handleBookmarkClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBookmark(destination.slug);
  };

  return (
    <article className={`editorial-card dest-card dest-card--${variant}`}>
      <div className="dest-card__media-wrap">
        <Link
          to={`/destinations/${destination.slug}`}
          className="editorial-frame dest-card__frame"
          aria-label={`Explore ${destination.name}, ${destination.country}`}
        >
          <img
            src={destination.heroImage}
            alt={`${destination.name}, ${destination.country} — ${destination.imageAlt}`}
          />
        </Link>

        <button
          type="button"
          onClick={handleBookmarkClick}
          className={`bookmark-btn bookmark-btn--icon dest-card__bookmark ${
            saved ? 'bookmark-btn--saved' : ''
          }`}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${destination.name} from saved places`
              : `Save ${destination.name} to your atlas`
          }
          title={saved ? 'Saved to your Atlas' : 'Save place'}
        >
          <Bookmark
            size={15}
            strokeWidth={1.75}
            fill={saved ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>

        {indexLabel && <span className="dest-card__index">{indexLabel}</span>}
      </div>

      <div className="dest-card__body">
        <div className="dest-card__meta">
          <span className="meta-mono">{destination.country}</span>
          <span className="dest-card__dot" aria-hidden="true">
            ·
          </span>
          <span className="meta-mono">{destination.categories[0]}</span>
        </div>

        <h3 className="dest-card__title">
          <Link to={`/destinations/${destination.slug}`}>{destination.name}</Link>
        </h3>

        <p className="dest-card__excerpt">{destination.shortIntro}</p>

        <div className="dest-card__footer">
          <span className="meta-mono dest-card__coords">{destination.coordinates}</span>
          <Link to={`/destinations/${destination.slug}`} className="dest-card__link">
            <span>Read Guide</span>
            <ArrowUpRight size={15} strokeWidth={1.65} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
