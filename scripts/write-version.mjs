// Runs before `next build`. Writes public/version.json from package.json so the
// file is part of public/ when the build starts. (Vercel only serves files it
// finds in public/ or in the Next.js build itself; files added to out/ after
// the build are not deployed. That is why /version.json was missing on the live
// site in v4.0.0.) Open pages compare this with their own version.
import { readFileSync, writeFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
writeFileSync('public/version.json', JSON.stringify({ version: pkg.version }) + '\n');
console.log(`version.json: ${pkg.version}`);
