// Local preview server: node serve.mjs, then open http://127.0.0.1:4173
// Serves this folder the way GitHub Pages does: /contact redirects to /contact/, which serves contact/index.html.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.PORT || 4173);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};
// Source and tooling files are not part of the site.
const hidden = /(^|[\\/])(\.|src[\\/]|node_modules[\\/])|\.mjs$|\.md$/;

const isDirectory = path => stat(path).then(s => s.isDirectory(), () => false);

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  let relative;
  try {
    relative = normalize(decodeURIComponent(url.pathname)).replace(/^[\\/]+/, '');
  } catch {
    return res.writeHead(400).end('Bad request');
  }
  let file = join(root, relative);
  if (!file.startsWith(root) || hidden.test(relative)) return res.writeHead(404).end('Not found');

  if (await isDirectory(file)) {
    if (!url.pathname.endsWith('/')) {
      return res.writeHead(301, { Location: url.pathname + '/' + url.search }).end();
    }
    file = join(file, 'index.html');
  }
  try {
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' }).end(data);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`Previewing at http://127.0.0.1:${port}`));
