import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { stories } from '../data/stories';
import NewsletterSection from '../components/NewsletterSection';

export default function StoriesPage() {
  useDocumentTitle(
    'Stories',
    'Long-form editorial travel essays, field dispatches, and documentary photography from The Hidden Atlas.'
  );

  const [leadStory, secondStory, thirdStory, ...restStories] = stories;

  return (
    <div className="page-transition page-offset">
      <div className="container">
        <header className="page-intro">
          <div className="page-intro__grid">
            <div>
              <span className="eyebrow eyebrow--rule eyebrow--forest">
                The Journal · Issue No. 14
              </span>
              <h1 className="page-intro__title">Stories &amp; Field Essays</h1>
            </div>
            <p className="page-intro__desc">
              Slow-form reporting on overlooked towns, craft traditions, shifting weather, and the
              people who shape remote places.
            </p>
          </div>
        </header>

        {/* LAYOUT 1: FEATURED LONG-FORM LEAD ARTICLE */}
        {leadStory && (
          <article className="editorial-card story-lead" aria-labelledby="lead-story-title">
            <div>
              <Link
                to={`/stories/${leadStory.slug}`}
                className="editorial-frame story-lead__frame"
              >
                <img src={leadStory.heroImage} alt={leadStory.imageAlt} />
              </Link>
              <p className="photo-credit">Photograph: {leadStory.imageCredit}</p>
            </div>

            <div>
              <span className="eyebrow eyebrow--forest">
                Featured Essay · {leadStory.location}
              </span>
              <h2 id="lead-story-title" className="story-lead__title">
                <Link to={`/stories/${leadStory.slug}`}>{leadStory.title}</Link>
              </h2>
              <p className="story-lead__excerpt">{leadStory.excerpt}</p>

              <div className="story-byline">
                <span>By {leadStory.author}</span>
                <span>{leadStory.date}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Clock size={12} aria-hidden="true" />
                  {leadStory.readTime}
                </span>
              </div>

              <Link to={`/stories/${leadStory.slug}`} className="btn">
                <span>Read Full Essay</span>
                <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
              </Link>
            </div>
          </article>
        )}

        {/* LAYOUT 2: ASYMMETRICAL TWO-ARTICLE EDITORIAL FEATURE PAIR */}
        <section className="story-pair" aria-label="Highlighted journal dispatches">
          {secondStory && (
            <article className="editorial-card">
              <Link
                to={`/stories/${secondStory.slug}`}
                className="editorial-frame story-card__frame--landscape"
              >
                <img src={secondStory.heroImage} alt={secondStory.imageAlt} />
              </Link>
              <div className="story-card__body">
                <span className="eyebrow">
                  {secondStory.category} · {secondStory.location}
                </span>
                <h2 className="story-card__title">
                  <Link to={`/stories/${secondStory.slug}`}>{secondStory.title}</Link>
                </h2>
                <p className="story-card__excerpt">{secondStory.excerpt}</p>
                <div className="story-byline">
                  <span>{secondStory.author}</span>
                  <span>{secondStory.readTime}</span>
                </div>
                <Link to={`/stories/${secondStory.slug}`} className="text-link">
                  <span>Continue Reading</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          )}

          {thirdStory && (
            <article className="editorial-card">
              <Link
                to={`/stories/${thirdStory.slug}`}
                className="editorial-frame story-card__frame--portrait"
              >
                <img src={thirdStory.heroImage} alt={thirdStory.imageAlt} />
              </Link>
              <div className="story-card__body">
                <span className="eyebrow">
                  {thirdStory.category} · {thirdStory.location}
                </span>
                <h2 className="story-card__title">
                  <Link to={`/stories/${thirdStory.slug}`}>{thirdStory.title}</Link>
                </h2>
                <p className="story-card__excerpt">{thirdStory.excerpt}</p>
                <div className="story-byline">
                  <span>{thirdStory.author}</span>
                  <span>{thirdStory.readTime}</span>
                </div>
                <Link to={`/stories/${thirdStory.slug}`} className="text-link">
                  <span>Continue Reading</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          )}
        </section>

        {/* LAYOUT 3: THREE-COLUMN PRINT MAGAZINE INDEX */}
        {restStories.length > 0 && (
          <section aria-labelledby="archive-stories-heading" style={{ paddingBottom: '5rem' }}>
            <div className="section-header" style={{ marginBottom: '2.5rem' }}>
              <div>
                <span className="eyebrow eyebrow--rule eyebrow--forest">More From the Archive</span>
                <h2 id="archive-stories-heading" className="section-header__title">
                  Related dispatches &amp; visual essays
                </h2>
              </div>
            </div>

            <div className="story-triptych">
              {restStories.map((story) => (
                <article key={story.slug} className="editorial-card story-triptych__item">
                  <Link
                    to={`/stories/${story.slug}`}
                    className="editorial-frame story-triptych__frame"
                  >
                    <img src={story.heroImage} alt={story.imageAlt} />
                  </Link>
                  <div className="story-card__body">
                    <span className="meta-mono">{story.location}</span>
                    <h3 className="story-card__title" style={{ fontSize: '1.55rem' }}>
                      <Link to={`/stories/${story.slug}`}>{story.title}</Link>
                    </h3>
                    <p className="story-card__excerpt">{story.subtitle}</p>
                    <div className="story-byline" style={{ marginBottom: '1rem' }}>
                      <span>{story.author}</span>
                      <span>{story.readTime}</span>
                    </div>
                    <Link to={`/stories/${story.slug}`} className="text-link">
                      <span>Read Story</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      <NewsletterSection variant="linen" />
    </div>
  );
}
