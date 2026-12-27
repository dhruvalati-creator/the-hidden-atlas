import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { editorialMedia } from '../data/editorialMedia';
import NewsletterSection from '../components/NewsletterSection';

const PILLARS = [
  {
    num: '01',
    title: 'Attention Over Speed',
    body: 'We believe a single town walked slowly over three mornings reveals more than six capitals crossed off in a week. Every dossier we publish is built for lingering rather than rushing.',
  },
  {
    num: '02',
    title: 'Living Local Culture',
    body: 'Places are not open-air museums or backdrops. We highlight local bakers, boatbuilders, textile weavers, and seasonal traditions—and encourage travelers to arrive as considerate guests.',
  },
  {
    num: '03',
    title: 'Overlooked Geography',
    body: 'When tourism concentrates onto a handful of famous corridors, both traveler and resident lose something vital. Our atlas looks one valley further, one ferry beyond, and one season off-peak.',
  },
];

export default function AboutPage() {
  useDocumentTitle(
    'About',
    'Curiosity is the best way to travel — read the editorial philosophy behind The Hidden Atlas.'
  );

  return (
    <div className="page-transition page-offset">
      <div className="container">
        {/* Editorial Header */}
        <header className="about-hero">
          <div>
            <span className="eyebrow eyebrow--rule eyebrow--forest">
              Editorial Philosophy · Est. Issue 01
            </span>
            <h1 className="about-hero__title">Curiosity is the best way to travel.</h1>
          </div>

          <p className="about-hero__lead">
            The Hidden Atlas is an independent digital travel journal created to encourage
            meaningful exploration, deepen appreciation for local cultures, and celebrate places
            quietly thriving beyond the well-trodden tourist circuits.
          </p>
        </header>

        {/* Paired Editorial Photography Diptych */}
        <section className="about-diptych" aria-label="Editorial photography">
          <figure style={{ margin: 0 }}>
            <div className="editorial-frame about-diptych__wide">
              <img src={editorialMedia.aboutWide.url} alt={editorialMedia.aboutWide.alt} />
            </div>
            <figcaption className="photo-credit">
              {editorialMedia.aboutWide.caption} — {editorialMedia.aboutWide.credit}
            </figcaption>
          </figure>

          <figure style={{ margin: 0 }}>
            <div className="editorial-frame about-diptych__tall">
              <img src={editorialMedia.aboutTall.url} alt={editorialMedia.aboutTall.alt} />
            </div>
            <figcaption className="photo-credit">
              {editorialMedia.aboutTall.caption} — {editorialMedia.aboutTall.credit}
            </figcaption>
          </figure>
        </section>
      </div>

      {/* Editorial Manifesto Essay */}
      <section className="section">
        <div className="container">
          <div className="about-essay">
            <div className="about-essay__side">
              <span className="eyebrow eyebrow--rule eyebrow--forest">Why We Publish</span>
              <h2>A counterweight to algorithmic travel.</h2>
            </div>

            <div className="about-essay__text">
              <p>
                Modern travel planning has grown strangely uniform. Search engines and social feeds
                funnel millions of curious people toward the same viewpoints, the same cafés, and
                the same hurried itineraries—leaving whole coastlines, mountain valleys, and craft
                towns unseen just a few kilometers away.
              </p>
              <p>
                The Hidden Atlas began as a modest collection of field notebooks kept by writers,
                architects, and documentary photographers who preferred regional trains, misty
                mornings, and conversations at neighborhood tables. Today it remains strictly
                independent: no sponsored hotel lists, no affiliate pop-ups, and no ranking of the
                world’s beauty into clickbait countdowns.
              </p>
              <p>
                Whether you are planning an autumn walk across the Greater Caucasus or simply
                reading about a car-free Dutch fenland village from your desk at dusk, we hope
                these pages remind you how vast, textured, and surprising the world remains.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', marginTop: '0.75rem' }}>
                <Link to="/discover" className="btn">
                  <span>Explore the Atlas</span>
                  <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn btn--outline">
                  <span>Pitch a Place or Story</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Guiding Principles */}
      <section className="section section--linen" aria-labelledby="pillars-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow eyebrow--rule eyebrow--forest">Guiding Ethos</span>
              <h2 id="pillars-heading" className="section-header__title">
                How we choose what belongs in the Atlas
              </h2>
            </div>
          </div>

          <div className="pillars-grid">
            {PILLARS.map((item) => (
              <div key={item.num} className="pillar-item">
                <span className="pillar-item__num">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection variant="ivory" />
    </div>
  );
}
