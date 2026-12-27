import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, Menu, X, Bookmark, Compass } from 'lucide-react';
import { useBookmarks } from '../context/BookmarksContext';

const NAV_LINKS = [
  { to: '/discover', label: 'Discover' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/stories', label: 'Stories' },
  { to: '/about', label: 'About' },
];

export default function Navbar({ onOpenSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { count } = useBookmarks();

  const isHome = location.pathname === '/';

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const transparent = isHome && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={`site-header ${
          menuOpen
            ? 'site-header--menu-open'
            : transparent
              ? 'site-header--transparent'
              : 'site-header--solid'
        }`}
      >
        <div className="container site-header__inner">
          <Link to="/" className="brand-mark" aria-label="The Hidden Atlas Home">
            <Compass size={19} strokeWidth={1.5} aria-hidden="true" />
            <span className="brand-mark__text">The Hidden Atlas</span>
          </Link>

          <nav className="primary-nav" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `primary-nav__link ${isActive ? 'primary-nav__link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            {count > 0 && (
              <Link
                to="/discover?saved=true"
                className="header-saved"
                aria-label={`View ${count} saved destinations`}
                title="Saved destinations"
              >
                <Bookmark size={15} strokeWidth={1.75} fill="currentColor" aria-hidden="true" />
                <span>{count}</span>
              </Link>
            )}

            <button
              type="button"
              className="icon-action"
              onClick={onOpenSearch}
              aria-label="Search destinations and stories"
              title="Search (Press /)"
            >
              <Search size={18} strokeWidth={1.65} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="icon-action mobile-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? (
                <X size={20} strokeWidth={1.65} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={1.65} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer__inner">
          <p className="eyebrow eyebrow--ivory">Issue No. 14 — Winter Edition</p>
          <nav className="mobile-drawer__nav" aria-label="Mobile Navigation">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            {NAV_LINKS.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
            <Link to="/discover?saved=true" onClick={() => setMenuOpen(false)}>
              Saved Places ({count})
            </Link>
          </nav>

          <div className="mobile-drawer__footer">
            <p>
              An independent digital travel journal dedicated to quiet places, living craft, and
              slow geography.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
