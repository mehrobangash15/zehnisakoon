// After `next build`, list every file in out/ that the service worker should
// cache for offline use, and stamp the service worker with a build id.
import { readdirSync, statSync, writeFileSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';

const OUT = 'out';
const SKIP = [/^404/, /^_not-found/, /^precache\.json$/, /^sw\.js$/, /\.map$/, /^(next|vercel|window|globe|file)\.svg$/, /^logo(-clear)?\.png$/];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const urls = new Set();
const hash = createHash('sha256');
for (const file of walk(OUT)) {
  const rel = relative(OUT, file).split(sep).join('/');
  if (SKIP.some((r) => r.test(rel))) continue;
  hash.update(rel + statSync(file).size);
  if (rel.endsWith('.html')) {
    const route = rel === 'index.html' ? '/' : '/' + rel.replace(/(\/index)?\.html$/, '');
    urls.add(route);
  } else {
    urls.add('/' + rel);
  }
}

const list = [...urls].sort();
writeFileSync(join(OUT, 'precache.json'), JSON.stringify(list));
const id = hash.digest('hex').slice(0, 12);
const swPath = join(OUT, 'sw.js');
writeFileSync(swPath, readFileSync(swPath, 'utf8').replace('__BUILD_ID__', id));
const kb = list.reduce((n, u) => {
  try { return n + statSync(join(OUT, u === '/' ? 'index.html' : u.endsWith('.txt') || u.includes('.') ? u.slice(1) : u.slice(1) + '.html')).size; } catch { return n; }
}, 0) / 1024;
console.log(`precache: ${list.length} files, ~${Math.round(kb)} KB, build ${id}`);
