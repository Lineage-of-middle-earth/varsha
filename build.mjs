// Builds the static site: one index.html per page, plus the single-file edition.
// Usage: node build.mjs   (Node.js 18+, no packages needed)
import { mkdir, writeFile } from 'node:fs/promises';
import { pages } from './src/pages.mjs';
import { documentHtml } from './src/layout.mjs';
import { makePortableEdition } from './src/portable.mjs';

/**
 * Templates write site-root links ("/contact?type=x", "/assets/a.jpg", "/site.css").
 * Rewrite them relative to the page's folder so the site works on any host path and
 * when opened straight from disk. Page links point at folders: "/contact" → "../contact/".
 */
function relativise(html, prefix) {
  return html.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (_, attr, target) => {
    const [, path, query = ''] = target.match(/^([^?#]*)(.*)$/);
    const isFile = path.includes('.') || path.includes('/');
    const url = isFile ? path : path ? path + '/' : '';
    return `${attr}="${prefix}${url}${query}"`;
  });
}

const builtPages = [];
for (const page of pages) {
  const html = documentHtml({ ...page, page: page.slug, body: page.render() });
  const isHome = page.slug === 'home';
  const file = isHome ? 'index.html' : `${page.slug}/index.html`;
  if (!isHome) await mkdir(page.slug, { recursive: true });
  await writeFile(file, relativise(html, isHome ? './' : '../'));
  builtPages.push({ slug: page.slug, html });
  console.log('wrote', file);
}

await makePortableEdition(builtPages, 'Varsha-Impex-merged.html');
console.log('wrote Varsha-Impex-merged.html');
