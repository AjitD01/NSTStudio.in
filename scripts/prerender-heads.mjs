// Runs after `vite build`. Gives /about, /blog and the blog post their own HTML head, so link
// previews (WhatsApp, LinkedIn, X) and crawlers that don't run scripts see the right title, text,
// picture and canonical. Writes dist/<page>.html, not dist/<page>/index.html: Netlify would
// redirect /about to /about/ for a folder. The app still sets the same tags itself when it runs.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const SITE = 'https://nststudio.in';
const pages = JSON.parse(readFileSync(new URL('../src/state/pages.json', import.meta.url), 'utf8'));
const base = readFileSync('dist/index.html', 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function setMeta(doc, attr, key, value) {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`);
  if (!re.test(doc)) throw new Error(`dist/index.html has no <meta ${attr}="${key}">`);
  return doc.replace(re, `<meta ${attr}="${key}" content="${esc(value)}" />`);
}

for (const [route, page] of Object.entries(pages)) {
  if (route === 'home') continue;
  const url = SITE + page.path;
  let doc = base.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>\n    <link rel="canonical" href="${url}" />`);
  doc = setMeta(doc, 'name', 'description', page.description);
  doc = setMeta(doc, 'property', 'og:url', url);
  doc = setMeta(doc, 'property', 'og:title', page.title);
  doc = setMeta(doc, 'property', 'og:description', page.description);
  doc = setMeta(doc, 'name', 'twitter:title', page.title);
  doc = setMeta(doc, 'name', 'twitter:description', page.description);
  if (page.image) {
    doc = setMeta(doc, 'property', 'og:image', SITE + page.image);
    doc = setMeta(doc, 'name', 'twitter:image', SITE + page.image);
    doc = setMeta(doc, 'property', 'og:image:height', page.imageHeight);
    doc = setMeta(doc, 'property', 'og:image:alt', page.imageAlt);
    doc = setMeta(doc, 'property', 'og:type', 'article');
  }
  const out = `dist${page.path}.html`;
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, doc);
  console.log(`page head: ${out}`);
}
