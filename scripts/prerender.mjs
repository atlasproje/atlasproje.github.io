// Turns the single-page app into one real HTML file per page (TR + EN),
// each with its own title, description, canonical/hreflang tags and the full
// page content, then writes sitemap.xml and robots.txt.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, ROUTES, buildHead, fileFor, sitemapXml, robotsTxt } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
);

const template = readFileSync(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--seo-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('index.html is missing the <!--seo-head--> / <!--app-html--> placeholders');
}

const page = (route, opts) =>
  template
    .replace('<html lang="tr">', `<html lang="${route.lang}">`)
    .replace('<!--seo-head-->', buildHead(route, opts))
    .replace('<!--app-html-->', render(route));

for (const route of ROUTES) {
  const file = join(dist, fileFor(route));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(route));
  console.log(`prerendered ${fileFor(route)}`);
}

// Unknown URLs: show the home page, but tell search engines not to index it
writeFileSync(join(dist, '404.html'), page({ lang: 'tr', page: 'home' }, { noindex: true }));

writeFileSync(join(dist, 'sitemap.xml'), sitemapXml(new Date().toISOString().slice(0, 10)));
writeFileSync(join(dist, 'robots.txt'), robotsTxt());
console.log('wrote 404.html, sitemap.xml, robots.txt');

rmSync(ssrDir, { recursive: true, force: true });
