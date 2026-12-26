const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 5050;
const ROOT = __dirname;
const WEB_ROOT = path.join(ROOT, 'website');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]);
  const isAppOrDocs = clean.startsWith('/app') || clean.startsWith('/docs');
  const baseDir = isAppOrDocs ? ROOT : WEB_ROOT;
  const rel = isAppOrDocs ? clean.replace(/^\/+/, '') : clean.replace(/^\/+/, '');
  const candidates = [];

  if (!rel || rel.endsWith('/')) {
    candidates.push(path.join(baseDir, rel, 'index.html'));
  } else {
    candidates.push(path.join(baseDir, rel));
    candidates.push(path.join(baseDir, rel + '.html'));
    candidates.push(path.join(baseDir, rel, 'index.html'));
  }

  for (const file of candidates) {
    const normalized = path.normalize(file);
    if (!normalized.startsWith(ROOT)) continue;
    if (fs.existsSync(normalized) && fs.statSync(normalized).isFile()) {
      return normalized;
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const target = resolveFile(req.url || '/');
  if (!target) {
    const notFound = path.join(WEB_ROOT, '404.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    if (fs.existsSync(notFound)) {
      fs.createReadStream(notFound).pipe(res);
    } else {
      res.end('404 Not Found');
    }
    return;
  }
  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin'
  });
  fs.createReadStream(target).pipe(res);
});

server.listen(PORT, () => {
  console.log(`Elisabeth's Kitchen Dev Server running at http://localhost:${PORT}`);
  console.log(`  Website Publik : http://localhost:${PORT}/`);
  console.log(`  App Login      : http://localhost:${PORT}/app/login`);
});
