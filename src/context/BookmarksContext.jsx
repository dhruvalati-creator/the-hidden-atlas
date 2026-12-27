import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const STORAGE_KEY = 'hidden_atlas_bookmarks_v1';
const BookmarksContext = createContext(null);

function readInitialBookmarks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function BookmarksProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(readInitialBookmarks);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota or private browsing errors gracefully
    }
  }, [bookmarks]);

  const isBookmarked = useCallback(
    (slug) => bookmarks.includes(slug),
    [bookmarks]
  );

  const toggleBookmark = useCallback((slug) => {
    setBookmarks((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }, []);

  const clearBookmarks = useCallback(() => {
    setBookmarks([]);
  }, []);

  return (
    <BookmarksContext.Provider
      value={{
        bookmarks,
        count: bookmarks.length,
        isBookmarked,
        toggleBookmark,
        clearBookmarks,
      }}
    >
      {children}
    </BookmarksContext.Provider>
  );
}

export function useBookmarks() {
  const ctx = useContext(BookmarksContext);
  if (!ctx) {
    throw new Error('useBookmarks must be used within BookmarksProvider');
  }
  return ctx;
}
