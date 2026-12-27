import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { destinations } from '../data/destinations';
import { stories } from '../data/stories';
import { editorialMedia } from '../data/editorialMedia';
import DestinationCard from '../components/DestinationCard';
import NewsletterSection from '../components/NewsletterSection';

export default function HomePage() {
  useDocumentTitle(
    '',
    'The Hidden Atlas — An independent travel and discovery journal of overlooked places, extraordinary people, and journeys worth taking.'
  );

  // Three distinctive features for "Places worth getting lost in"
  const leadFeatures = [
    destinations.find((d) => d.slug === 'hallstatt-austria'),
    destinations.find((d) => d.slug === 'chefchaouen-morocco'),
    destinations.find((d) => d.slug === 'faroe-islands'),
  ].filter(Boolean);

  // Curated destinations mosaic (distinct from the three lead features above)
  const curatedDestinations = [
    destinations.find((d) => d.slug === 'giethoorn-netherlands'),
    destinations.find((d) => d.slug === 'gokarna-india'),
    destinations.find((d) => d.slug === 'albarracin-spain'),
    destinations.find((d) => d.slug === 'shirakawa-go-japan'),
    destinations.find((d) => d.slug === 'svaneti-georgia'),
  ].filter(Boolean);

  const featuredStory = stories[0];

  return (
    <div className="page-transition">
      {/* FULL-BLEED EDITORIAL HERO */}
      <section className="hero" aria-label="Featured Destination">
        <div className="hero__media">
          <img
            src={editorialMedia.homeHero.url}
            alt={editorialMedia.homeHero.alt}
          />
          <div className="hero__scrim" aria-hidden="true" />
        </div>

        <div className="hero__content">
          <div className="container">
            <div className="hero__layout">
              <div>
                <span className="eyebrow eyebrow--ivory eyebrow--rule">
                  Independent Travel &amp; Discovery Journal
                </span>
                <h1 className="hero__headline">
                  The world is bigger than the places you know.
                </h1>
                <p className="hero__support">
                  A journal of overlooked places, extraordinary people and journeys worth taking.
                </p>
                <div className="hero__actions">
                  <Link to="/discover" className="btn btn--ivory">
                    <span>Explore the Atlas</span>
                    <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
                  </Link>
                  <Link to="/stories" className="text-link text-link--ivory">
                    <span>Read Current Issue</span>
                    <ArrowUpRight size={15} strokeWidth={1.65} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="hero__dateline">
                <span className="hero__dateline-place">{editorialMedia.homeHero.location}</span>
                <span className="hero__dateline-meta">
                  {editorialMedia.homeHero.coordinates}
                  <br />
                  {editorialMedia.homeHero.issue}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: PLACES WORTH GETTING LOST IN */}
      <section className="section" aria-labelledby="lost-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow eyebrow--rule eyebrow--forest">Field Dispatches · 01</span>
              <h2 id="lost-heading" className="section-header__title">
                Places worth getting lost in
              </h2>
            </div>
            <div className="section-header__aside">
              <p>
                Three landscapes defined by geography, craft, and the quiet persistence of local
                life—best met on foot at dawn.
              </p>
            </div>
          </div>

          <div className="lost-triptych">
            {leadFeatures.map((dest, idx) => (
              <div key={dest.slug} className={`lost-triptych__item--${idx + 1}`}>
                <DestinationCard
                  destination={dest}
                  variant={idx === 1 ? 'tall' : idx === 0 ? 'wide' : 'feature'}
                  indexLabel={`0${idx + 1}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: EDITORIAL SPLIT LAYOUT */}
      <section className="section section--linen" aria-labelledby="split-heading">
        <div className="container">
          <div className="manifesto-split">
            <div className="manifesto-split__photo-col">
              <div className="editorial-frame manifesto-split__frame">
                <img
                  src={editorialMedia.homeSplit.url}
                  alt={editorialMedia.homeSplit.alt}
                />
              </div>
              <div className="manifesto-split__caption">
                <span>{editorialMedia.homeSplit.caption}</span>
                <span>{editorialMedia.homeSplit.credit}</span>
              </div>
            </div>

            <div className="manifesto-split__card">
              <span className="eyebrow eyebrow--rule eyebrow--forest">Editorial Note · 02</span>
              <h2 id="split-heading" className="manifesto-split__title">
                Not all beautiful places are famous.
              </h2>
              <div className="manifesto-split__body">
                <p>
                  Most travel media orbits the same thirty landmarks, photographed from identical
                  balconies at identical hours. Yet step two valleys beyond the main railway line
                  and the world opens up into something altogether quieter and more durable.
                </p>
                <p>
                  The Hidden Atlas exists for travelers who linger—who read a town through its
                  morning bakeries, weathered stone masonry, shifting weather, and the stories of
                  people who call remote margins home.
                </p>
              </div>
              <blockquote className="manifesto-split__quote">
                “To travel attentively is to trade the rush of collecting places for the privilege
                of truly noticing one.”
              </blockquote>
              <Link to="/about" className="text-link">
                <span>Read Our Philosophy</span>
                <ArrowRight size={15} strokeWidth={1.65} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED TRAVEL STORY */}
      {featuredStory && (
        <section className="section section--forest" aria-labelledby="featured-story-heading">
          <div className="container">
            <div className="featured-story">
              <div>
                <span className="eyebrow eyebrow--ivory eyebrow--rule">
                  Featured Story · {featuredStory.category}
                </span>
                <h2 id="featured-story-heading" className="featured-story__title">
                  {featuredStory.title}
                </h2>
                <p className="featured-story__excerpt">{featuredStory.excerpt}</p>

                <div className="featured-story__meta">
                  <span>By {featuredStory.author}</span>
                  <span>{featuredStory.location}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Clock size={13} aria-hidden="true" />
                    {featuredStory.readTime}
                  </span>
                </div>

                <div className="hero__actions">
                  <Link to={`/stories/${featuredStory.slug}`} className="btn btn--ivory">
                    <span>Read the Essay</span>
                    <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                  </Link>
                  <Link to="/stories" className="text-link text-link--ivory">
                    <span>All Journal Stories</span>
                    <ArrowUpRight size={15} strokeWidth={1.65} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="featured-story__visual">
                <Link
                  to={`/stories/${featuredStory.slug}`}
                  className="editorial-frame editorial-frame--zoom featured-story__frame"
                >
                  <img
                    src={featuredStory.heroImage}
                    alt={featuredStory.imageAlt}
                  />
                </Link>
                <span className="featured-story__tag">{featuredStory.location}</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4: CURATED DESTINATIONS MOSAIC */}
      <section className="section" aria-labelledby="curated-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow eyebrow--rule eyebrow--forest">Curated Atlas · 04</span>
              <h2 id="curated-heading" className="section-header__title">
                Quiet corners across five longitudes
              </h2>
            </div>
            <div>
              <Link to="/discover" className="text-link">
                <span>Browse All {destinations.length} Destinations</span>
                <ArrowRight size={15} strokeWidth={1.65} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="curated-mosaic">
            {curatedDestinations.map((dest, idx) => (
              <div key={dest.slug} className={`curated-mosaic__slot--${idx}`}>
                <DestinationCard
                  destination={dest}
                  variant={idx === 0 ? 'wide' : idx === 1 ? 'standard' : 'compact'}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: NEWSLETTER */}
      <NewsletterSection variant="linen" />
    </div>
  );
}
