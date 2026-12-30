// Turns the built app into one real HTML file per page, plus sitemap.xml, llms.txt,
// the 404 page and the redirect rules. Runs after both Vite builds (see "build" in package.json).
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { categoriesData, headTags, pages, productsData, render, SITE_URL, states } from '../dist-ssr/entry-server.js';

const DIST = 'dist';
const template = readFileSync(join(DIST, 'index.html'), 'utf8');
const manifest = JSON.parse(readFileSync(join(DIST, '.vite/manifest.json'), 'utf8'));

const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const save = (file, content) => {
  mkdirSync(dirname(join(DIST, file)), { recursive: true });
  writeFileSync(join(DIST, file), content);
};

const toHtml = ([tag, attributes, text]) => {
  const attrs = Object.entries(attributes).map(([key, value]) => ` ${key}="${escape(value)}"`).join('');
  if (tag === 'meta' || tag === 'link') return `<${tag}${attrs} data-seo>`;
  return `<${tag}${attrs} data-seo>${tag === 'script' ? text : escape(text)}</${tag}>`;
};

// Fonts used by the first headings and paragraphs
const fontLinks = Object.values(manifest)
  .map((entry) => entry.file)
  .filter((file) => /(hind-latin-400-normal|instrument-sans-latin-700-normal).*\.woff2$/.test(file))
  .map((file) => `<link rel="preload" href="/${file}" as="font" type="font/woff2" crossorigin>`);

// The scripts a page needs, so the browser fetches them at once instead of one after another
function moduleLinks(modules) {
  const files = new Set();
  const styles = new Set();
  const visit = (key) => {
    const entry = manifest[key];
    if (!entry || files.has(entry.file)) return;
    files.add(entry.file);
    (entry.css || []).forEach((file) => styles.add(file));
    (entry.imports || []).forEach(visit);
  };
  modules.forEach(visit);
  return [...files].filter((file) => !template.includes(file)).map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`)
    .concat([...styles].filter((file) => !template.includes(file)).map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`));
}

async function buildPage(path, modules) {
  const { html, seo } = await render(path);
  if (!seo) throw new Error(`${path} did not set its SEO tags`);
  const head = [...headTags(seo).map(toHtml), ...fontLinks, ...moduleLinks(modules)].join('\n  ');
  // Functions as replacements, because page text can contain "$&"
  return { seo, html: template.replace('<!--seo-head-->', () => head).replace('<!--app-html-->', () => html) };
}

const changedOn = new Map();
function lastChanged(files) {
  const key = files.join('|');
  if (!changedOn.has(key)) {
    let date = '';
    try {
      date = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { encoding: 'utf8' }).trim();
    } catch {
      // Not a Git checkout
    }
    changedOn.set(key, date);
  }
  return changedOn.get(key);
}

const built = [];
for (const page of pages) {
  const cityData = page.data?.filter((file) => /Data\.js$/.test(file) && !file.includes('products')) || [];
  const { html, seo } = await buildPage(page.path, [page.module, ...cityData]);
  if (seo.path !== page.path || seo.noindex) throw new Error(`${page.path} rendered as ${seo.path}`);
  save(page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`, html);
  built.push({ ...page, seo });
}
save('404.html', (await buildPage('/404', [])).html);

// Sitemap: every page once, with the date its content last changed and its own picture
save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${built.map(({ path, module, image, data = [] }) => {
    const date = lastChanged([module, ...data]);
    return `  <url><loc>${SITE_URL}${path}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}${image ? `<image:image><image:loc>${SITE_URL}${image}</image:loc></image:image>` : ''}</url>`;
  }).join('\n')}
</urlset>
`);

// Plain-text guide to the site for AI assistants (llmstxt.org)
const line = ({ path, seo }) => `- [${seo.title.split(' | ')[0]}](${SITE_URL}${path}): ${seo.description}`;
const inSection = (test) => built.filter((page) => test(page.path)).map(line).join('\n');
// Plain hyphens, because some readers guess the wrong encoding for .txt files
save('llms.txt', `# Sunrise Industries

> Manufacturer, stockist and exporter of stainless steel, mild steel and brass pipe nipples in Ahmedabad, Gujarat, India. Also supplies flanges, couplings, tubes, sheets, brass parts and CNC-machined parts. Working since 2010.

- Works: 125-41, Small Scale Co Op Ind Estate Ltd, B/H Ajit Mill, Rakhiyal Road, Ahmedabad 380023, Gujarat, India
- Phone and WhatsApp: +91 62641 31446, +91 97830 43132
- Email: sales@sunrise.industries (sales), exports@sunrise.industries (exports)
- Nipple types: hex, barrel, close, reducing, hose, long and welded
- Grades: SS 304, 304L, 316, 316L, mild steel (black and galvanised) and brass
- Threads: BSPT, BSPP and NPT
- Sizes: 1/8" to 4" nominal bore. Hex nipples run from 1/8" to 2".

## Main pages

${inSection((path) => ['/', '/products', '/bulk-orders', '/about-us', '/contact-us', '/market-area'].includes(path))}

## Product categories, with size, weight and thread charts

${inSection((path) => path.startsWith('/product-category/'))}

## Products

${inSection((path) => path.startsWith('/product/'))}

## States and cities supplied

${states.map((state) => `- [${state.name}](${SITE_URL}/${state.slug}): ${state.cities.map((city) => `[${city.name}](${SITE_URL}/${state.slug}/${city.slug})`).join(', ')}`).join('\n')}
`.replace(/[–—]/g, '-'));

// Old addresses that used to show a city page without its state
const cityRedirects = states.flatMap((state) => state.cities.map((city) => `  RewriteRule ^${city.slug}/?$ ${SITE_URL}/${state.slug}/${city.slug} [R=301,L]`));
const rules = readFileSync(join(DIST, '.htaccess'), 'utf8');
if (!rules.includes('  # CITY REDIRECTS')) throw new Error('.htaccess lost its CITY REDIRECTS marker');
save('.htaccess', rules.replace('  # CITY REDIRECTS', cityRedirects.join('\n')));

rmSync(join(DIST, '.vite'), { recursive: true });
rmSync('dist-ssr', { recursive: true });
console.log(`Pre-rendered ${built.length} pages (${categoriesData.length} categories, ${Object.keys(productsData).length} products, ${states.length} states)`);
