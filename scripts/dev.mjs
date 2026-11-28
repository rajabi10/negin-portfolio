import './build.mjs';
import { renderDesk } from '../src/desk.mjs';
import { homepagePreview } from './homepage-preview.mjs';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, sep, extname } from 'node:path';

await import('./widget-preview.mjs');

const root = resolve(fileURLToPath(new URL('../dist/', import.meta.url)));
const port = Number(process.env.PORT || 43187);
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.png':'image/png', '.svg':'image/svg+xml', '.ttf':'font/ttf', '.woff2':'font/woff2', '.pdf':'application/pdf', '.webp':'image/webp' };
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const preview = /^\/(en|fa)\/preview\/?$/.exec(url.pathname);
    if (preview) {
      res.writeHead(200, {'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
      res.end(renderDesk(preview[1], '', homepagePreview));
      return;
    }
    let target = resolve(root, `.${decodeURIComponent(url.pathname)}`);
    if (target !== root && !target.startsWith(`${root}${sep}`)) { res.writeHead(403).end(); return; }
    if (extname(target).toLowerCase() === '.php') {
      if (target === resolve(root, 'contact.php') && req.method === 'POST') {
        const acceptsJson = req.headers.accept?.includes('application/json');
        res.writeHead(503, {'Content-Type': acceptsJson ? 'application/json' : 'text/html; charset=utf-8','Cache-Control':'no-store'});
        res.end(acceptsJson ? JSON.stringify({sent:false, preview:true}) : '<meta charset="utf-8"><title>Local preview</title><p>Local preview. Email delivery is disabled.</p><p lang="fa" dir="rtl">در پیش‌نمایش محلی، ارسال ایمیل غیرفعال است.</p><a href="/en/#contact">Contact</a> · <a href="/fa/#contact">ارتباط</a>');
      } else { res.writeHead(404).end(); }
      return;
    }
    if ((await stat(target)).isDirectory()) {
      if (!url.pathname.endsWith('/')) { res.writeHead(308, { Location:`${url.pathname}/${url.search}` }).end(); return; }
      target = resolve(target, 'index.html');
    }
    res.writeHead(200, { 'Content-Type': types[extname(target)] || 'application/octet-stream', 'Cache-Control':'no-cache' });
    res.end(await readFile(target));
  } catch { res.writeHead(404, { 'Content-Type':'text/plain' }).end('Page not found'); }
}).listen(port, '127.0.0.1', () => console.log(`Portfolio: http://127.0.0.1:${port}`));
