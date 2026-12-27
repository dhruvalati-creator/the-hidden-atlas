import { useEffect } from 'react';

export function useDocumentTitle(title, description) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} — The Hidden Atlas`
      : 'The Hidden Atlas — An Independent Travel & Discovery Journal';
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}
