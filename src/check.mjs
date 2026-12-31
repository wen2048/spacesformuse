// Automated static verification: ensures all internal links, assets, hreflang,
// canonicals, sitemap entries, and JSON-LD blocks are valid.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '..', 'dist');

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

if (!fs.existsSync(DIST)) {
  console.error('dist/ does not exist. Run npm run build first.');
  process.exit(1);
}

const files = walk(DIST);
const htmlFiles = files.filter(f => f.endsWith('.html'));
const errors = [];
const warnings = [];
let imgRefs = 0;
let internalLinks = 0;

function existsRoute(routePath) {
  const clean = routePath.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(DIST, 'index.html'));
  const rel = clean.replace(/^\/+/, '');
  const full = path.join(DIST, rel);
  if (fs.existsSync(full) && fs.statSync(full).isFile()) return true;
  if (fs.existsSync(path.join(full, 'index.html'))) return true;
  return false;
}

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file);
  const html = fs.readFileSync(file, 'utf8');

  const isDemo = rel.startsWith(`demos${path.sep}`);
  if (!/<title>.+<\/title>/s.test(html)) errors.push(`${rel}: missing <title>`);
  if (!isDemo) {
    if (!/rel="canonical"/.test(html)) errors.push(`${rel}: missing canonical link`);
    if (!/rel="alternate" hreflang="en"/.test(html)) errors.push(`${rel}: missing hreflang="en"`);
    if (!/rel="alternate" hreflang="zh-Hant"/.test(html)) errors.push(`${rel}: missing hreflang="zh-Hant"`);
    if (!/rel="alternate" hreflang="zh-Hans"/.test(html)) errors.push(`${rel}: missing hreflang="zh-Hans"`);
    if (!/rel="alternate" hreflang="ja"/.test(html)) errors.push(`${rel}: missing hreflang="ja"`);
  }

  // Validate JSON-LD blocks
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { errors.push(`${rel}: invalid JSON-LD (${e.message})`); }
  }

  // Validate local src/href paths
  for (const m of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
    const target = m[1];
    if (target.startsWith('//')) continue;
    if (m[0].startsWith('src=')) imgRefs++;
    else internalLinks++;
    if (!existsRoute(target)) {
      errors.push(`${rel}: broken local path ${target}`);
    }
  }
}

for (const req of ['sitemap.xml', 'rss.xml', 'llms.txt', 'llms-full.txt', 'a9828ebf1d3fa02e369e62d883ffac34.txt', 'robots.txt', '_headers', '_redirects', '404.html', 'favicon.svg', 'manifest.webmanifest']) {
  if (!fs.existsSync(path.join(DIST, req))) errors.push(`Missing required file: ${req}`);
}

const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const urlCount = (sitemap.match(/<loc>/g) || []).length;
if (urlCount < 100) warnings.push(`Expected 100+ sitemap URLs, got ${urlCount}`);

if (errors.length) {
  console.error(`FAIL: ${errors.length} error(s):`);
  errors.slice(0, 30).forEach(e => console.error('  -', e));
  process.exit(1);
}

console.log(`PASS: ${htmlFiles.length} HTML pages, ${urlCount} sitemap URLs, ${internalLinks} internal links, ${imgRefs} local asset refs verified.`);
if (warnings.length) warnings.forEach(w => console.warn('WARN:', w));
