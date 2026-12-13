import { useEffect } from 'react';
import { PATHS, type Route } from './router';

const SITE = 'https://nststudio.in';

/** Search title and description of each page. Its canonical is its own address. */
const HEAD: Record<Route, { title: string; description: string }> = {
  home: {
    title: 'NST STUDIO | Nikunj Storytelling Studio — Story First',
    description:
      'Nikunj Storytelling Studio (NST) is a storytelling-driven creative studio in Pune & Mumbai for film, animation, branding and creative education.',
  },
  about: {
    title: 'About | NST Studio — Nikunj Storytelling Studio',
    description:
      'NST Studio uncovers the story behind a brand, gives it direction, and builds the visual and verbal world around it: work that is felt and remembered.',
  },
  blog: {
    title: 'Blog | NST Studio — Storytelling and Brands',
    description: 'Notes from NST Studio on storytelling, design and building brands people remember.',
  },
  post: {
    title: 'Transparent Storytelling Builds Unforgettable Brands | NST Studio',
    description:
      'Good design is obvious; great design is transparent. Why the same is true of storytelling, and how transparent stories build unforgettable brands.',
  },
};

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
        headline: 'Transparent Storytelling Builds Unforgettable Brands',
        description,
        image: `${SITE}/blog/transparent-storytelling.jpg`,
        datePublished: '2026-07-20',
        url,
        mainEntityOfPage: url,
        author: { '@type': 'Organization', name: 'NST Studio', url: `${SITE}/` },
        publisher: { '@id': `${SITE}/#studio` },
      });
      document.head.appendChild(script);
    }
  }, [route]);
}
