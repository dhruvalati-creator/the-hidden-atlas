import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <div className="page-transition page-offset">
      <div className="container" style={{ paddingBlock: '6rem', textAlign: 'center' }}>
        <span className="eyebrow eyebrow--forest">Off the Map · 404</span>
        <h1 style={{ fontSize: 'var(--text-3xl)', marginBlock: '1rem' }}>
          This coordinate is uncharted.
        </h1>
        <p className="lead" style={{ maxWidth: '46ch', marginInline: 'auto', marginBottom: '2.25rem' }}>
          The page you are looking for may have moved or does not exist in this issue of The Hidden
          Atlas.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/" className="btn">
            Return Home
          </Link>
          <Link to="/discover" className="btn btn--outline">
            Explore the Atlas
          </Link>
        </div>
      </div>
    </div>
  );
}
