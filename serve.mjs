import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const pages = ['collections','gemstones','manufacturing','about','contact','policies','rjc-compliance-policy','best-endeavours-for-rjc','aml-cft-policy','grievance-policy','human-rights-policy','supply-chain-policy','certifications'];
const caps = ['cast','handmade','beaded','texture','tube','vermeil','gold-silver','brass'].map(s => 'assets/cap-'+s+'.webp');
const allowed = new Set(['index.html','Varsha-Impex-merged.html','site.js','site.css', ...pages.map(p => p+'/index.html'), ...caps,
  ...['hero-jewellery','silver-collection','gemstones-showcase','craftsmanship-oem'].map(p => 'assets/'+p+'.jpg')]);
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.webp':'image/webp'};
http.createServer(async (req,res) => {
  try {
    let path = decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1);
    if (!path) path = 'index.html';
    const page = path.replace(/\/$/,'');
    if (pages.includes(page)) {
      if (!path.endsWith('/')) {
        const search = new URL(req.url,'http://localhost').search;
        res.writeHead(302,{Location:'/'+page+'/'+search}).end();
        return;
      }
      path = page+'/index.html';
    }
    if (!allowed.has(path)) { res.writeHead(404).end('Page not found'); return; }
    const data = await readFile(fileURLToPath(new URL(path,import.meta.url)));
    res.writeHead(200,{'Content-Type':mime[extname(path)],'Cache-Control':'no-cache'}).end(data);
  } catch { res.writeHead(400).end('Unable to read this page'); }
}).listen(Number(process.env.PORT || 4173),'127.0.0.1');
