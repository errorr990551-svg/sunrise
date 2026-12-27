// Tells Bing, and the search engines that share its IndexNow list, which pages changed.
// Run it after a deploy:  npm run indexnow            (add -- --dry-run to only see the list)
//
// It reads the live site, compares the words on each page with the last run (indexnow-sent.json)
// and sends only the pages that are new, changed or gone. A design-only change sends nothing.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { SITE_URL } from '../src/site.js';

const ENDPOINT = 'https://www.bing.com/indexnow';
const SENT = new URL('indexnow-sent.json', import.meta.url);
const dryRun = process.argv.includes('--dry-run');

const stop = (message) => {
  console.error(message);
  process.exit(1);
};

const read = async (path) => {
  const response = await fetch(SITE_URL + path, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
  if (response.status !== 200) throw new Error(`${path} answered ${response.status}`);
  return response.text();
};

// The words a visitor or a search result shows: title, description and main text
function fingerprint(html) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (!title || !description || !main) return null;
  return createHash('sha256').update([title, description, main].join('\n')).digest('hex').slice(0, 16);
}

// The key is public on purpose: Bing reads this file to check that the sender controls the site
const keyFile = readdirSync(new URL('../public/', import.meta.url)).find((file) => /^[0-9a-f]{32}\.txt$/.test(file));
if (!keyFile) stop('No IndexNow key file in public/');
const key = keyFile.replace('.txt', '');
const liveKey = await read(`/${keyFile}`).catch((error) => stop(`The key file is not live yet, so nothing was sent: ${error.message}`));
if (liveKey.trim() !== key) stop('The live key file has other text in it, so nothing was sent');

const paths = [...(await read('/sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
if (!paths.length) stop('The live sitemap is empty, so nothing was sent');

const now = {};
const queue = [...paths];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let path = queue.shift(); path; path = queue.shift()) {
    now[path] = fingerprint(await read(path));
    if (!now[path]) throw new Error(`${path} has no title, description or main text`);
  }
})).catch((error) => stop(`Nothing was sent: ${error.message}`));

const before = existsSync(SENT) ? JSON.parse(readFileSync(SENT, 'utf8')) : {};
const changed = paths.filter((path) => now[path] !== before[path]);
const gone = Object.keys(before).filter((path) => !(path in now));
const urlList = [...changed, ...gone].map((path) => SITE_URL + path);

console.log(`${paths.length} live pages: ${changed.length} new or changed, ${gone.length} gone`);
if (urlList.length <= 20) urlList.forEach((url) => console.log(`  ${url}`));
if (!urlList.length || dryRun) process.exit(0);

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE_URL).host, key, keyLocation: `${SITE_URL}/${keyFile}`, urlList }),
  signal: AbortSignal.timeout(30000)
}).catch((error) => stop(`Could not reach ${ENDPOINT}: ${error.cause?.message || error.message}`));

// 200: received. 202: received, key check still to come.
if (response.status !== 200 && response.status !== 202) stop(`Bing refused the list (${response.status}): ${(await response.text()).slice(0, 300)}`);
writeFileSync(SENT, `${JSON.stringify(Object.fromEntries(paths.map((path) => [path, now[path]])), null, 1)}\n`);
console.log(`Sent ${urlList.length} addresses to Bing (answer ${response.status}). Commit scripts/indexnow-sent.json.`);
