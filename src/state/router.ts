import { useEffect, useState } from 'react';
import pages from './pages.json';

export type Route = 'home' | 'projects' | 'blog' | 'about' | 'post';

/** Real page addresses (not '#/about' hashes), so Google can list each page on its own (src/state/pages.json). */
export const PATHS: Record<Route, string> = {
  home: pages.home.path,
  projects: pages.projects.path,
  blog: pages.blog.path,
  about: pages.about.path,
  post: pages.post.path,
};

const BY_PATH: Record<string, Route> = Object.fromEntries(
  Object.entries(PATHS).map(([route, path]) => [path, route as Route]),
);

/** The address path without a trailing slash ('/' stays '/'). */
export const currentPath = () => window.location.pathname.replace(/(.)\/+$/, '$1');

/** Old '#/about'-style links keep working: they move to the real address, without a reload. */
if (typeof window !== 'undefined' && window.location.hash.startsWith('#/')) {
  const path = window.location.hash.slice(1).replace(/(.)\/+$/, '$1');
  window.history.replaceState(null, '', BY_PATH[path] ? path : '/');
}

const readRoute = (): Route => BY_PATH[currentPath()] ?? 'home';

/** Path router: '/projects', '/blog', '/about' and the blog post are separate pages, everything else is home. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    const onChange = () => setRoute(readRoute());
    window.addEventListener('popstate', onChange);
    window.addEventListener('nst:route', onChange);
    return () => {
      window.removeEventListener('popstate', onChange);
      window.removeEventListener('nst:route', onChange);
    };
  }, []);

  return route;
}

/** Move to a page's address (a new history entry, so Back works) and tell the app. */
export function goToPath(route: Route, hash = '') {
  window.history.pushState(null, '', PATHS[route] + hash);
  window.dispatchEvent(new Event('nst:route'));
}

/**
 * Navigate to a page or a home-page section (on the projects page, sectionId is the
 * category to open: '/projects#packaging'). The page-transition curtain listens for
 * this event, covers the screen, then changes the address underneath it.
 */
export function navigate(route: Route, sectionId?: string) {
  window.dispatchEvent(new CustomEvent('nst:navigate', { detail: { route, sectionId } }));
}

export function scrollToSection(sectionId: string, behavior: ScrollBehavior = 'smooth') {
  document.getElementById(sectionId)?.scrollIntoView({ behavior, block: 'start' });
}
