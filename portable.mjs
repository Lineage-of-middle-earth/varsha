import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function makePortableHomepage(root, name, pageNames) {
  const read = file => readFile(join(root, file), 'utf8');
  const homepage = await read('index.html');
  const css = await read('site.css');
  const js = await read('site.js');
  const bodies = {};
  const titles = {};
  const rewriteLinks = markup => markup
    .replace(/href="\.\.?\/index\.html"/g, 'href="#/home"')
    .replace(/href="\.\.?\/([\w-]+)\/index\.html([^"]*)"/g, 'href="#/$1$2"');
  for (const page of pageNames) {
    const html = page === 'home' ? homepage : await read(page+'/index.html');
    bodies[page] = rewriteLinks(html.match(/<body>([\s\S]*?)<\/body>/)[1])
      .replace(/src="\.\.?\/assets\/([^"]+)"/g, 'data-photo="$1"');
    titles[page] = html.match(/<title>(.*?)<\/title>/)[1];
  }

  // Pack each photograph once. The homepage displays on first paint, even in a static preview.
  const photos = new Map();
  for (const [, filename] of bodies.home.matchAll(/data-photo="([^"]+)"/g)) {
    if (!photos.has(filename)) {
      const bytes = await readFile(join(root, 'assets', filename));
      const mime = filename.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
      photos.set(filename, 'data:' + mime + ';base64,' + bytes.toString('base64'));
    }
  }
  const placed = new Set();
  const firstPaint = bodies.home.replace(/data-photo="([^"]+)"/g, (attribute, name) => {
    if (placed.has(name)) return attribute;
    placed.add(name);
    return attribute + ' src="' + photos.get(name) + '"';
  });
  const json = value => JSON.stringify(value).replaceAll('<','\\u003c');
  const controller = `
const pageBodies = ${json(bodies)};
const pageTitles = ${json(titles)};
const photos = new Map([...document.querySelectorAll('img[data-photo][src]')].map(img => [img.dataset.photo, img.getAttribute('src')]));
let cleanup;
let lastRoute;
function renderRoute() {
  const route = location.hash.startsWith('#/') ? location.hash.slice(2) : 'home';
  if (route === lastRoute) return;
  const [requested, query = ''] = route.split('?');
  const page = Object.hasOwn(pageBodies, requested) ? requested : 'home';
  if (cleanup) cleanup.abort();
  cleanup = new AbortController();
  if (page !== 'home' || lastRoute !== undefined) document.body.innerHTML = pageBodies[page];
  document.querySelectorAll('img[data-photo]:not([src])').forEach(img => img.src = photos.get(img.dataset.photo));
  document.title = pageTitles[page];
  bindControls(query, cleanup.signal);
  if (lastRoute !== undefined) window.scrollTo(0,0);
  lastRoute = route;
}
function bindControls(search, signal) {
${js.replace('new URLSearchParams(location.search)', 'new URLSearchParams(search)')
  .replace('menu.focus();\n  }\n});','menu.focus();\n  }\n}, {signal});')
  .replace("if (e.matches) setMenu(false); });","if (e.matches) setMenu(false); }, {signal});")}
}
window.addEventListener('hashchange', () => { if (location.hash !== '#main') renderRoute(); });
renderRoute();`;
  const head = homepage.slice(0,homepage.indexOf('<body>'))
    .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>'+css+'</style>')
    .replace(/<script defer src="[^"]*"><\/script>/,'');
  await writeFile(join(root, name),head+'<body>'+firstPaint+'<script>'+controller+'</script></body></html>');
}
