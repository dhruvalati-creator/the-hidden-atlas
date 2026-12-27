import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, Bookmark, RotateCcw } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CATEGORIES, destinations, getCountries } from '../data/destinations';
import { useBookmarks } from '../context/BookmarksContext';
import DestinationCard from '../components/DestinationCard';
import NewsletterSection from '../components/NewsletterSection';

// Varied editorial grid rhythm so cards never form a repetitive uniform grid
function getGridPattern(index) {
  const cycle = index % 5;
  if (cycle === 0) return { slot: 'wide', variant: 'wide' };
  if (cycle === 1) return { slot: 'narrow', variant: 'tall' };
  return { slot: 'third', variant: 'standard' };
}

export default function DiscoverPage() {
  useDocumentTitle(
    'Discover',
    'Search and filter overlooked destinations by country, landscape, and travel style on The Hidden Atlas.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const { bookmarks, count: savedCount } = useBookmarks();

  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [country, setCountry] = useState(() => searchParams.get('country') || 'All Countries');
  const [category, setCategory] = useState(() => searchParams.get('category') || 'All');
  const [savedOnly, setSavedOnly] = useState(() => searchParams.get('saved') === 'true');

  // Keep state aligned if user navigates via navbar search or Saved link
  useEffect(() => {
    const urlQ = searchParams.get('q');
    const urlSaved = searchParams.get('saved');
    if (urlQ !== null && urlQ !== query) setQuery(urlQ);
    if (urlSaved === 'true' && !savedOnly) setSavedOnly(true);
  }, [searchParams]);

  const countries = useMemo(() => getCountries(), []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return destinations.filter((dest) => {
      if (savedOnly && !bookmarks.includes(dest.slug)) return false;
      if (country !== 'All Countries' && dest.country !== country) return false;
      if (category !== 'All' && !dest.categories.includes(category)) return false;
      if (normalized) {
        const haystack = [
          dest.name,
          dest.country,
          dest.region,
          dest.shortIntro,
          ...dest.categories,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalized)) return false;
      }
      return true;
    });
  }, [query, country, category, savedOnly, bookmarks]);

  const hasActiveFilters =
    Boolean(query.trim()) ||
    country !== 'All Countries' ||
    category !== 'All' ||
    savedOnly;

  const resetFilters = () => {
    setQuery('');
    setCountry('All Countries');
    setCategory('All');
    setSavedOnly(false);
    setSearchParams({});
  };

  return (
    <div className="page-transition page-offset">
      <div className="container">
        {/* Editorial Page Intro */}
        <header className="page-intro">
          <div className="page-intro__grid">
            <div>
              <span className="eyebrow eyebrow--rule eyebrow--forest">Atlas Exploration</span>
              <h1 className="page-intro__title">Discover the Atlas</h1>
            </div>
            <p className="page-intro__desc">
              Filter by terrain, country, or quiet curiosity. Bookmark places to build your own
              personal field list—saved directly in your browser.
            </p>
          </div>
        </header>

        {/* Search & Filter Controls */}
        <section className="discover-controls" aria-label="Filter destinations">
          <div className="discover-controls__top">
            <div className="discover-search">
              <Search size={17} strokeWidth={1.6} className="discover-search__icon" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by town, region, country, or landscape..."
                aria-label="Search destinations"
                className="discover-search__input"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="discover-search__clear"
                  aria-label="Clear search query"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>

            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              aria-label="Filter by country"
              className="discover-select"
            >
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setSavedOnly((prev) => !prev)}
              className={`saved-filter-btn ${savedOnly ? 'saved-filter-btn--active' : ''}`}
              aria-pressed={savedOnly}
            >
              <Bookmark
                size={14}
                strokeWidth={1.75}
                fill={savedOnly ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>Saved ({savedCount})</span>
            </button>
          </div>

          <div className="category-pills" role="group" aria-label="Travel categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`category-pill ${category === cat ? 'category-pill--active' : ''}`}
                aria-pressed={category === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Result Status Bar */}
        <div className="discover-status">
          <p className="meta-mono" aria-live="polite">
            Showing {filtered.length} of {destinations.length} documented places
            {category !== 'All' ? ` · ${category}` : ''}
            {country !== 'All Countries' ? ` · ${country}` : ''}
            {savedOnly ? ' · Saved Only' : ''}
          </p>

          {hasActiveFilters && (
            <button type="button" onClick={resetFilters} className="text-link">
              <RotateCcw size={13} aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Varied Editorial Destination Grid */}
        {filtered.length > 0 ? (
          <section className="discover-grid" aria-label="Destination results" style={{ paddingBottom: '5rem' }}>
            {filtered.map((dest, idx) => {
              const { slot, variant } = getGridPattern(idx);
              return (
                <div key={dest.slug} className={`discover-grid__slot--${slot}`}>
                  <DestinationCard
                    destination={dest}
                    variant={variant}
                    indexLabel={`0${idx + 1}`}
                  />
                </div>
              );
            })}
          </section>
        ) : (
          <div className="discover-empty" style={{ marginBottom: '5rem' }}>
            <h3>No places match your current filters</h3>
            <p>
              {savedOnly && savedCount === 0
                ? 'You have not bookmarked any destinations yet. Click the bookmark icon on any place to save it to your personal atlas.'
                : 'Try broadening your country, category, or search term to see more of the atlas.'}
            </p>
            <button type="button" onClick={resetFilters} className="btn">
              View All Destinations
            </button>
          </div>
        )}
      </div>

      <NewsletterSection variant="linen" />
    </div>
  );
}
