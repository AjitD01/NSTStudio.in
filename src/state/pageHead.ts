import { useEffect } from 'react';
import pages from './pages.json';
import { PATHS, type Route } from './router';

const SITE = 'https://nststudio.in';

/** Search title and description of each page (src/state/pages.json, also used by scripts/prerender-heads.mjs). */
const HEAD: Record<Route, { title: string; description: string }> = pages;

function setHeadTag(selector: string, make: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = make();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const metaTag = (key: string, name: string) => () => {
  const m = document.createElement('meta');
  m.setAttribute(key, name);
  return m;
};

/** Keeps the title, description, canonical and og:url in step with the page being shown. */
export function usePageHead(route: Route) {
  useEffect(() => {
    const { title, description } = HEAD[route];
    const url = `${SITE}${PATHS[route]}`;
    document.title = title;
    setHeadTag('meta[name="description"]', metaTag('name', 'description'), 'content', description);
    setHeadTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', url);
    setHeadTag('meta[property="og:url"]', metaTag('property', 'og:url'), 'content', url);

    // The blog post also tells Google it is an article (headline, date, picture, author).
    document.getElementById('ld-post')?.remove();
    if (route === 'post') {
      const script = Object.assign(document.createElement('script'), { type: 'application/ld+json', id: 'ld-post' });
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: pages.post.headline,
        description,
        image: `${SITE}${pages.post.image}`,
        datePublished: pages.post.published,
        url,
        mainEntityOfPage: url,
        author: { '@type': 'Organization', name: 'NST Studio', url: `${SITE}/` },
        publisher: { '@id': `${SITE}/#studio` },
      });
      document.head.appendChild(script);
    }
  }, [route]);
}
