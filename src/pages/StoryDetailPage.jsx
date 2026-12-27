import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, MapPin } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getStoryBySlug, stories } from '../data/stories';
import NewsletterSection from '../components/NewsletterSection';

export default function StoryDetailPage() {
  const { slug } = useParams();
  const story = getStoryBySlug(slug);

  useDocumentTitle(
    story ? story.title : 'Story Not Found',
    story ? story.subtitle : 'Editorial travel stories on The Hidden Atlas.'
  );

  if (!story) {
    return (
      <div className="page-transition page-offset">
        <div className="container" style={{ paddingBlock: '5rem', textAlign: 'center' }}>
          <span className="eyebrow">Article Not Found</span>
          <h1 style={{ fontSize: 'var(--text-2xl)', marginBlock: '1rem' }}>
            We could not find that journal story.
          </h1>
          <Link to="/stories" className="btn">
            Return to Stories
          </Link>
        </div>
      </div>
    );
  }

  const related = story.relatedSlugs
    .map((s) => stories.find((item) => item.slug === s))
    .filter(Boolean);

  return (
    <div className="page-transition page-offset">
      <article className="container">
        <div style={{ marginBottom: '1.75rem' }}>
          <Link to="/stories" className="text-link">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to All Stories</span>
          </Link>
        </div>

        <header className="article-header">
          <span className="eyebrow eyebrow--forest">
            {story.category} · {story.location}
          </span>
          <h1 className="article-header__title">{story.title}</h1>
          <p className="article-header__subtitle">{story.subtitle}</p>
          <div className="article-header__meta">
            <span>By {story.author}</span>
            <span>{story.date}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Clock size={12} aria-hidden="true" />
              {story.readTime}
            </span>
          </div>
        </header>

        <figure style={{ margin: '0 auto 3.25rem', maxWidth: '1120px' }}>
          <div className="editorial-frame article-hero-frame" style={{ marginBottom: '0.6rem' }}>
            <img src={story.heroImage} alt={story.imageAlt} />
          </div>
          <figcaption className="photo-credit">
            {story.location} — Photograph: {story.imageCredit}
          </figcaption>
        </figure>

        <div className="article-body">
          {story.sections.map((sec, secIdx) => (
            <div key={secIdx}>
              {sec.heading && <h2>{sec.heading}</h2>}
              {sec.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className={secIdx === 0 && pIdx === 0 ? 'article-body__lead' : undefined}
                >
                  {p}
                </p>
              ))}

              {/* Insert Pull Quote cleanly after first section */}
              {secIdx === 0 && story.pullQuote && (
                <blockquote className="article-pullquote">“{story.pullQuote}”</blockquote>
              )}

              {/* Insert Inline Documentary Photograph after second section (or first if 2 sections) */}
              {secIdx === (story.sections.length > 2 ? 1 : 0) && story.inlineImage && (
                <figure className="article-inline-figure">
                  <div className="editorial-frame article-inline-figure__frame">
                    <img src={story.inlineImage} alt={story.inlineCaption} loading="lazy" />
                  </div>
                  <figcaption className="photo-credit">
                    {story.inlineCaption} — Photograph: {story.inlineCredit}
                  </figcaption>
                </figure>
              )}
            </div>
          ))}
        </div>

        {/* Author & Linked Destination Footer */}
        <footer className="article-author-box" style={{ marginBottom: '5rem' }}>
          <div>
            <span className="eyebrow">Written By</span>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', marginTop: '0.2rem' }}>
              {story.author}
            </p>
            <p className="meta-mono">{story.authorRole}</p>
          </div>

          {story.destinationSlug && (
            <Link to={`/destinations/${story.destinationSlug}`} className="btn btn--outline">
              <MapPin size={15} aria-hidden="true" />
              <span>View Destination Dossier</span>
            </Link>
          )}
        </footer>
      </article>

      {/* RELATED STORIES */}
      {related.length > 0 && (
        <section className="section section--linen" aria-labelledby="related-stories-heading">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="eyebrow eyebrow--rule eyebrow--forest">Further Reading</span>
                <h2 id="related-stories-heading" className="section-header__title">
                  Related stories
                </h2>
              </div>
              <Link to="/stories" className="text-link">
                All Stories
              </Link>
            </div>

            <div className="story-triptych">
              {related.map((item) => (
                <article key={item.slug} className="editorial-card story-triptych__item">
                  <Link
                    to={`/stories/${item.slug}`}
                    className="editorial-frame story-triptych__frame"
                  >
                    <img src={item.heroImage} alt={item.imageAlt} loading="lazy" />
                  </Link>
                  <div className="story-card__body">
                    <span className="meta-mono">{item.location}</span>
                    <h3 className="story-card__title" style={{ fontSize: '1.5rem' }}>
                      <Link to={`/stories/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <div className="story-byline" style={{ marginBottom: '0.85rem' }}>
                      <span>{item.author}</span>
                      <span>{item.readTime}</span>
                    </div>
                    <Link to={`/stories/${item.slug}`} className="text-link">
                      <span>Read Essay</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection variant="ivory" />
    </div>
  );
}
