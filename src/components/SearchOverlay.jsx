import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowUpRight, MapPin, BookOpen } from 'lucide-react';
import { destinations } from '../data/destinations';
import { stories } from '../data/stories';

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = 'hidden';
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const { matchedDestinations, matchedStories } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matchedDestinations: destinations.slice(0, 4),
        matchedStories: stories.slice(0, 3),
      };
    }
    return {
      matchedDestinations: destinations.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.categories.some((c) => c.toLowerCase().includes(q)) ||
          d.shortIntro.toLowerCase().includes(q)
      ),
      matchedStories: stories.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.subtitle.toLowerCase().includes(q) ||
          s.location.toLowerCase().includes(q) ||
          s.author.toLowerCase().includes(q)
      ),
    };
  }, [query]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    onClose();
    if (trimmed) {
      navigate(`/discover?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/discover');
    }
  };

  return (
    <div
      className="search-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Search The Hidden Atlas"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="search-overlay__panel">
        <div className="search-overlay__top">
          <span className="eyebrow">Search The Atlas</span>
          <button
            type="button"
            className="search-overlay__close"
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="search-overlay__form">
          <Search size={20} strokeWidth={1.5} className="search-overlay__icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a town, country, landscape, or story..."
            aria-label="Search query"
            className="search-overlay__input"
          />
          {query && (
            <button type="submit" className="btn search-overlay__submit">
              Explore Results
            </button>
          )}
        </form>

        <div className="search-overlay__results">
          <div>
            <p className="eyebrow search-overlay__group-label">
              <MapPin size={13} aria-hidden="true" />
              {query ? `Destinations (${matchedDestinations.length})` : 'Featured Destinations'}
            </p>
            {matchedDestinations.length > 0 ? (
              <ul className="search-list">
                {matchedDestinations.slice(0, 5).map((dest) => (
                  <li key={dest.slug}>
                    <Link
                      to={`/destinations/${dest.slug}`}
                      onClick={onClose}
                      className="search-list__item"
                    >
                      <img src={dest.heroImage} alt={dest.name} className="search-list__thumb" />
                      <div>
                        <span className="search-list__title">
                          {dest.name}, <em>{dest.country}</em>
                        </span>
                        <span className="search-list__meta">
                          {dest.categories.join(' · ')}
                        </span>
                      </div>
                      <ArrowUpRight size={16} aria-hidden="true" className="search-list__arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="search-empty">No destinations matched "{query}".</p>
            )}
          </div>

          <div>
            <p className="eyebrow search-overlay__group-label">
              <BookOpen size={13} aria-hidden="true" />
              {query ? `Journal Stories (${matchedStories.length})` : 'Recent Dispatches'}
            </p>
            {matchedStories.length > 0 ? (
              <ul className="search-list">
                {matchedStories.slice(0, 4).map((story) => (
                  <li key={story.slug}>
                    <Link
                      to={`/stories/${story.slug}`}
                      onClick={onClose}
                      className="search-list__item search-list__item--story"
                    >
                      <div>
                        <span className="search-list__title">{story.title}</span>
                        <span className="search-list__meta">
                          {story.location} · {story.readTime}
                        </span>
                      </div>
                      <ArrowUpRight size={16} aria-hidden="true" className="search-list__arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="search-empty">No stories matched "{query}".</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
