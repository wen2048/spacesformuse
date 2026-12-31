// IndexNow instant submission script for Spaces for Muse
// Pings https://api.indexnow.org/IndexNow (distributes to Bing, Microsoft Copilot, Yandex, Naver, Seznam)
// Usage:
//   npm run indexnow                        # Push all URLs from dist/sitemap.xml
//   node src/indexnow.mjs --dry-run         # Preview payload without sending
//   node src/indexnow.mjs --urls=u1,u2      # Push specific URLs only

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '..', 'dist');

export const INDEXNOW_HOST = 'spacesformuse.com';
export const INDEXNOW_KEY = 'a9828ebf1d3fa02e369e62d883ffac34';
export const INDEXNOW_KEY_LOCATION = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/IndexNow';

function parseArgs(argv) {
  const dryRun = argv.includes('--dry-run');
  const urlsArg = argv.find(a => a.startsWith('--urls='));
  const customUrls = urlsArg
    ? urlsArg.slice('--urls='.length).split(',').map(s => s.trim()).filter(Boolean)
    : null;
  return { dryRun, customUrls };
}

function readSitemapUrls() {
  const smPath = path.join(DIST, 'sitemap.xml');
  if (!fs.existsSync(smPath)) {
    throw new Error('dist/sitemap.xml not found. Run `npm run build` first.');
  }
  const xml = fs.readFileSync(smPath, 'utf8');
  return [...xml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map(m => m[1]);
}

async function main() {
  const { dryRun, customUrls } = parseArgs(process.argv.slice(2));
  const urls = customUrls && customUrls.length ? customUrls : readSitemapUrls();

  if (!urls.length) {
    console.error('No URLs to submit.');
    process.exit(1);
  }

  // Verify the key file is live before notifying search engines
  if (!dryRun) {
    const keyRes = await fetch(`${INDEXNOW_KEY_LOCATION}?cb=${Date.now()}`);
    const keyBody = (await keyRes.text()).trim();
    if (keyRes.status !== 200 || keyBody !== INDEXNOW_KEY) {
      throw new Error(
        `IndexNow key verification failed at ${INDEXNOW_KEY_LOCATION} (status=${keyRes.status}). Deploy first before running indexnow.`
      );
    }
  }

  // IndexNow accepts up to 10,000 URLs per POST
  const BATCH_SIZE = 10000;
  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const batch = urls.slice(i, i + BATCH_SIZE);
    const payload = {
      host: INDEXNOW_HOST,
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      urlList: batch,
    };

    if (dryRun) {
      console.log(`[dry-run] Would POST ${batch.length} URLs to ${ENDPOINT}`);
      console.log('Key location:', INDEXNOW_KEY_LOCATION);
      console.log('Sample URLs:', batch.slice(0, 5));
      continue;
    }

    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });
    const text = await res.text();
    console.log(`IndexNow POST batch (${batch.length} URLs) -> HTTP ${res.status} ${res.statusText}${text ? ` | ${text.slice(0, 200)}` : ''}`);
    if (res.status !== 200 && res.status !== 202) {
      process.exit(1);
    }
  }
}

main().catch(err => {
  console.error('IndexNow error:', err.message);
  process.exit(1);
});
