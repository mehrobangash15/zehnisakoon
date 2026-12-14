// Serves the static build (out/) the way Vercel does: clean URLs plus the
// security headers from vercel.json. Used by the Playwright tests.
import http from 'node:http';
import fs from 'node:fs';
import handler from 'serve-handler';

const port = Number(process.env.PORT || 4173);
const vercel = JSON.parse(fs.readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const global = vercel.headers.find((h) => h.source === '/(.*)').headers
  // HSTS and upgrade-insecure-requests only make sense over HTTPS
  .filter((h) => h.key !== 'Strict-Transport-Security')
  .map((h) => (h.key === 'Content-Security-Policy' ? { ...h, value: h.value.replace(/;\s*upgrade-insecure-requests/, '') } : h));
const perPath = Object.fromEntries(vercel.headers.filter((h) => h.source !== '/(.*)').map((h) => [h.source, h.headers]));

http.createServer((req, res) => {
  for (const h of global) res.setHeader(h.key, h.value);
  const path = (req.url || '/').split('?')[0];
  for (const h of perPath[path] || []) res.setHeader(h.key, h.value);
  return handler(req, res, { public: 'out', cleanUrls: true, trailingSlash: false });
}).listen(port, () => console.log(`Serving out/ on http://localhost:${port}`));
