import React, { useEffect, useRef, useState } from 'react';
import App from './App';
import { ProjectIntro } from './pages/ProjectIntro';

const pages = new Set(['dashboard', 'content-gen', 'poster-gen', 'social-gen', 'history', 'about']);
export function getEntryRoute(hash) {
  if (hash === '#main-content') return 'dashboard';
  if (hash === '#app' || hash.startsWith('#app/')) {
    const page = hash.split('/')[1];
    return pages.has(page) ? page : 'dashboard';
  }
  return null;
}

export function SiteEntry() {
  const [page, setPage] = useState(() => getEntryRoute(window.location.hash));
  const previous = useRef(page);
  useEffect(() => {
    const update = () => {
      // The existing app's skip link should focus content without leaving the app.
      if (window.location.hash === '#main-content') return;
      setPage(getEntryRoute(window.location.hash));
    };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  useEffect(() => {
    if (previous.current !== page) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.getElementById(page ? 'main-content' : 'intro-main')?.focus({ preventScroll: true });
      previous.current = page;
    }
    document.title = page ? 'EcoGen AI – Environmental Awareness Content Generator' : 'BMSIT — Our Environmental Project';
  }, [page]);
  return page ? <App key={page} initialPage={page} /> : <ProjectIntro />;
}
