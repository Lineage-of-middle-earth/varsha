// The single-file edition: every page, the CSS, the script and the photos in one HTML file
// that can be emailed or opened from anywhere. Pages switch by URL hash (#/contact).
import { readFile, writeFile } from 'node:fs/promises';

const bodyOf = html => html.match(/<body>([\s\S]*?)<\/body>/)[1];
// document.title takes plain text, so undo the HTML escaping.
const titleOf = html => html.match(/<title>(.*?)<\/title>/)[1]
  .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&amp;', '&');

/** Site-root links become hash routes; photos become data-photo references. */
function toPortableMarkup(markup) {
  return markup
    .replace(/href="\/"/g, 'href="#/home"')
    .replace(/href="\/([\w-]+)([^"]*)"/g, 'href="#/$1$2"')
    .replace(/src="\/assets\/([^"]+)"/g, 'data-photo="$1"');
}

async function dataUri(filename) {
  const bytes = await readFile(new URL('../assets/' + filename, import.meta.url));
  const mime = filename.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
  return `data:${mime};base64,${bytes.toString('base64')}`;
}

// Keeps JSON safe inside an inline <script>.
const scriptJson = value => JSON.stringify(value).replaceAll('<', '\\u003c');

/** @param pages [{ slug, html }] with site-root links, home first. */
export async function makePortableEdition(pages, outputFile) {
  const read = name => readFile(new URL('../' + name, import.meta.url), 'utf8');
  const [css, siteJs] = await Promise.all([read('site.css'), read('site.js')]);

  const bodies = {};
  const titles = {};
  for (const { slug, html } of pages) {
    bodies[slug] = toPortableMarkup(bodyOf(html));
    titles[slug] = titleOf(html);
  }

  // The home page is shown on first paint, so its photos are embedded in its <img> tags
  // (once each, so it still displays where scripts don't run). Photos used only on other
  // pages go in a lookup table instead.
  const placed = new Set();
  const used = new Set(Object.values(bodies).flatMap(body => [...body.matchAll(/data-photo="([^"]+)"/g)].map(m => m[1])));
  const uris = new Map();
  for (const name of used) uris.set(name, await dataUri(name));

  const firstPaint = bodies.home.replace(/data-photo="([^"]+)"/g, (attribute, name) => {
    if (placed.has(name)) return attribute;
    placed.add(name);
    return `${attribute} src="${uris.get(name)}"`;
  });
  const otherPhotos = Object.fromEntries([...uris].filter(([name]) => !placed.has(name)));

  const router = `
const pageBodies = ${scriptJson(bodies)};
const pageTitles = ${scriptJson(titles)};
const photos = new Map(Object.entries(${scriptJson(otherPhotos)}));
document.querySelectorAll('img[data-photo][src]').forEach(img => photos.set(img.dataset.photo, img.getAttribute('src')));

let lastRoute;
let teardown;
function renderRoute() {
  const route = location.hash.startsWith('#/') ? location.hash.slice(2) : 'home';
  if (route === lastRoute) return;
  const [requested, query = ''] = route.split('?');
  const page = Object.hasOwn(pageBodies, requested) ? requested : 'home';
  const firstRender = lastRoute === undefined;
  teardown?.abort();
  teardown = new AbortController();
  if (!(firstRender && page === 'home')) document.body.innerHTML = pageBodies[page];
  document.querySelectorAll('img[data-photo]:not([src])').forEach(img => { img.src = photos.get(img.dataset.photo); });
  document.title = pageTitles[page];
  initSite({ search: query, signal: teardown.signal });
  if (!firstRender) window.scrollTo(0, 0);
  lastRoute = route;
}
// "#main" is the skip link, not a page.
window.addEventListener('hashchange', () => { if (location.hash !== '#main') renderRoute(); });
renderRoute();`;

  const home = pages.find(p => p.slug === 'home').html;
  const head = home.slice(0, home.indexOf('<body>'))
    .replace('<html lang="en-IN">', '<html lang="en-IN" data-portable>')
    .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
    .replace(/<script defer src="[^"]*"><\/script>\n?/, '');

  await writeFile(outputFile, `${head}<body>${firstPaint}<script>${siteJs}\n${router}</script></body></html>\n`);
}
