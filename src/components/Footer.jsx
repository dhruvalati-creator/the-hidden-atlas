import { Link } from 'react-router-dom';
import { ArrowUp, Compass } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="brand-mark brand-mark--ivory">
              <Compass size={20} strokeWidth={1.5} aria-hidden="true" />
              <span className="brand-mark__text">The Hidden Atlas</span>
            </Link>
            <p className="site-footer__statement">
              An independent travel and discovery journal documenting overlooked towns, enduring
              craft, quiet coastlines, and slow geography across the world.
            </p>
            <p className="meta-mono site-footer__colophon">
              Issue No. 14 · Published Independently · Printed in Spirit
            </p>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Journal</h2>
            <ul>
              <li>
                <Link to="/discover">Discover the Atlas</Link>
              </li>
              <li>
                <Link to="/destinations">Destinations Index</Link>
              </li>
              <li>
                <Link to="/stories">Long-form Stories</Link>
              </li>
              <li>
                <Link to="/about">Editorial Philosophy</Link>
              </li>
              <li>
                <Link to="/contact">Contact &amp; Submissions</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Selected Places</h2>
            <ul>
              <li>
                <Link to="/destinations/hallstatt-austria">Hallstatt, Austria</Link>
              </li>
              <li>
                <Link to="/destinations/chefchaouen-morocco">Chefchaouen, Morocco</Link>
              </li>
              <li>
                <Link to="/destinations/giethoorn-netherlands">Giethoorn, Netherlands</Link>
              </li>
              <li>
                <Link to="/destinations/gokarna-india">Gokarna, India</Link>
              </li>
              <li>
                <Link to="/destinations/faroe-islands">Faroe Islands</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Correspondence</h2>
            <ul>
              <li>
                <a href="mailto:editors@thehiddenatlas.journal">
                  editors@thehiddenatlas.journal
                </a>
              </li>
              <li>
                <Link to="/contact">Pitch a Field Story</Link>
              </li>
              <li>
                <Link to="/discover?saved=true">Your Saved Places</Link>
              </li>
            </ul>
            <button
              type="button"
              onClick={scrollToTop}
              className="footer-top-btn"
              aria-label="Scroll back to top of page"
            >
              <span>Return to top</span>
              <ArrowUp size={14} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} The Hidden Atlas. All photography credited to creators.</p>
          <div className="site-footer__bottom-links">
            <Link to="/about">Manifesto</Link>
            <Link to="/contact">Write to Us</Link>
            <Link to="/discover">Full Index</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
