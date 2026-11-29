#!/usr/bin/env node
/**
 * Post-build quality gate for the static site.
 * Zero dependencies: runs against the generated `dist/` folder.
 *
 * Checks
 *  - required pages and public assets exist
 *  - every internal link and anchor resolves
 *  - titles, descriptions, canonicals and social metadata
 *  - exactly one h1 per page, viewport, lang, theme-color
 *  - duplicate IDs, broken ARIA references, images without alt
 *  - unresolved template placeholders
 *  - sitemap and robots.txt consistency
 *  - JSON-LD parses
 *  - no third-party scripts or font requests
 *  - CSS/JS weight budget
 */

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');

const errors = [];
const warnings = [];
const info = [];
const fail = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

if (!existsSync(dist)) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

const allFiles = walk(dist);
const htmlFiles = allFiles.filter((file) => file.endsWith('.html'));
const rel = (file) => relative(dist, file).replaceAll('\\', '/');

/* ---------------------------------------------------------------- pages */

const requiredRoutes = [
  ['/', 'index.html'],
  ['/about', 'about/index.html'],
  ['/experience', 'experience/index.html'],
  ['/skills', 'skills/index.html'],
  ['/projects', 'projects/index.html'],
  ['/interests', 'interests/index.html'],
  ['/contact', 'contact/index.html'],
  ['/cv', 'cv/index.html'],
  ['/privacy', 'privacy/index.html'],
  ['/terms', 'terms/index.html'],
  ['/404', '404.html'],
];

const routeFile = (route) => {
  if (route === '/') return join(dist, 'index.html');
  const clean = route.replace(/^\//, '');
  const direct = join(dist, `${clean}.html`);
  const nested = join(dist, clean, 'index.html');
  if (existsSync(direct)) return direct;
  if (existsSync(nested)) return nested;
  return null;
};

for (const [route, expected] of requiredRoutes) {
  if (!routeFile(route)) fail(`Missing page for route ${route} (expected dist/${expected})`);
}

const requiredAssets = [
  'favicon.svg',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'og.png',
  'site.webmanifest',
  'robots.txt',
  'sitemap.xml',
  'fonts/inter-latin-wght-normal.woff2',
  'fonts/instrument-serif-latin-400-normal.woff2',
  'fonts/jetbrains-mono-latin-500-normal.woff2',
];

for (const asset of requiredAssets) {
  if (!existsSync(join(dist, asset))) fail(`Missing required asset: /${asset}`);
}

/* ------------------------------------------------------------- helpers */

const read = (file) => readFileSync(file, 'utf8');

const resolveInternal = (href, fromFile) => {
  if (
    !href ||
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('data:') ||
    href.startsWith('javascript:')
  ) {
    return true;
  }

  const [rawPath] = href.split(/[?#]/);
  if (!rawPath) return true;

  const decoded = decodeURIComponent(rawPath);
  const target = decoded.startsWith('/')
    ? join(dist, decoded)
    : join(dirname(fromFile), decoded);

  const candidates = [target, join(target, 'index.html'), `${target}.html`];
  return candidates.some((candidate) => existsSync(candidate) && statSync(candidate).isFile());
};

const titles = new Map();
const descriptions = new Map();
const siteBase = (() => {
  const config = read(join(root, 'astro.config.mjs'));
  const match = config.match(/site:\s*'([^']+)'/);
  return match ? match[1].replace(/\/$/, '') : null;
})();

/* ------------------------------------------------------------ per page */

for (const file of htmlFiles) {
  const html = read(file);
  const page = rel(file);

  if (!/<html[^>]*lang="en"/.test(html)) fail(`${page}: missing <html lang="en">`);
  if (!/<meta name="viewport"/.test(html)) fail(`${page}: missing viewport meta`);
  if (!/<meta name="theme-color"/.test(html)) fail(`${page}: missing theme-color`);

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  if (!title) fail(`${page}: missing <title>`);
  else {
    if (title.length < 15) warn(`${page}: title is short (${title.length} chars): "${title}"`);
    if (title.length > 70) warn(`${page}: title is long (${title.length} chars): "${title}"`);
    if (titles.has(title)) fail(`${page}: duplicate title also used by ${titles.get(title)}`);
    else titles.set(title, page);
  }

  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim();
  if (!description) fail(`${page}: missing meta description`);
  else {
    if (description.length < 50) warn(`${page}: description is short (${description.length} chars)`);
    if (description.length > 180) warn(`${page}: description is long (${description.length} chars)`);
    if (descriptions.has(description)) {
      warn(`${page}: duplicate description also used by ${descriptions.get(description)}`);
    } else descriptions.set(description, page);
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical) fail(`${page}: missing canonical link`);
  else if (siteBase && !canonical.startsWith(siteBase)) {
    fail(`${page}: canonical "${canonical}" does not start with site "${siteBase}"`);
  }

  for (const property of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type']) {
    if (!html.includes(`property="${property}"`)) fail(`${page}: missing ${property}`);
  }
  if (!html.includes('name="twitter:card"')) fail(`${page}: missing twitter:card`);

  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) fail(`${page}: expected exactly one <h1>, found ${h1Count}`);

  const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const [, json] of jsonLdBlocks) {
    try {
      JSON.parse(json);
    } catch {
      fail(`${page}: JSON-LD does not parse`);
    }
  }
  if (jsonLdBlocks.length === 0) warn(`${page}: no JSON-LD structured data`);

  for (const placeholder of ['TODO', 'Lorem ipsum', '{{', 'undefined', 'NaN']) {
    if (html.includes(placeholder)) fail(`${page}: contains unresolved placeholder "${placeholder}"`);
  }

  /* ids + duplicates */
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const idSet = new Set();
  for (const id of ids) {
    if (idSet.has(id)) fail(`${page}: duplicate id "${id}"`);
    idSet.add(id);
  }

  /* aria references */
  for (const attr of ['aria-labelledby', 'aria-describedby', 'aria-controls']) {
    for (const match of html.matchAll(new RegExp(`${attr}="([^"]+)"`, 'g'))) {
      for (const id of match[1].split(/\s+/)) {
        if (id && !idSet.has(id)) fail(`${page}: ${attr}="${id}" points at a missing id`);
      }
    }
  }

  /* links */
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]*)"/g)) {
    const href = match[1];
    if (href.startsWith('#') && href.length > 1) {
      const target = href.slice(1);
      if (target !== 'top' && !idSet.has(target)) fail(`${page}: anchor "${href}" has no target`);
      continue;
    }
    if (!resolveInternal(href, file)) fail(`${page}: broken internal link "${href}"`);
  }

  /* images */
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="[^"]*"/.test(match[0])) fail(`${page}: <img> without alt attribute`);
  }

  /* new-tab safety */
  for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    if (!/rel="[^"]*noopener/.test(match[0])) warn(`${page}: target="_blank" without noopener`);
  }

  /* third-party runtime requests */
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(html)) {
    fail(`${page}: references Google Fonts at runtime`);
  }
  if (/<script[^>]+src="https?:\/\//.test(html)) {
    fail(`${page}: loads a third-party script`);
  }
}

/* ------------------------------------------------------ sitemap & robots */

const sitemapPath = join(dist, 'sitemap.xml');
if (existsSync(sitemapPath)) {
  const sitemap = read(sitemapPath);
  if (!sitemap.trimStart().startsWith('<?xml')) fail('sitemap.xml: missing XML declaration');
  if (!sitemap.includes('<urlset')) fail('sitemap.xml: missing <urlset>');

  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (locs.length < 10) fail(`sitemap.xml: only ${locs.length} URLs`);
  for (const [route] of requiredRoutes) {
    if (route === '/404') continue;
    if (siteBase && !locs.some((loc) => loc === `${siteBase}${route === '/' ? '/' : route}`)) {
      fail(`sitemap.xml: missing route ${route}`);
    }
  }
  info.push(`sitemap: ${locs.length} URLs`);
}

const robotsPath = join(dist, 'robots.txt');
if (existsSync(robotsPath)) {
  const robots = read(robotsPath);
  if (!/Sitemap:\s*https?:\/\//.test(robots)) fail('robots.txt: missing absolute Sitemap line');
  if (/Disallow:\s*\/\s*$/m.test(robots)) warn('robots.txt: blocks the whole site');
}

/* ---------------------------------------------------------- weight budget */

const bytes = (files) => files.reduce((total, file) => total + statSync(file).size, 0);
const cssFiles = allFiles.filter((file) => file.endsWith('.css'));
const jsFiles = allFiles.filter((file) => file.endsWith('.js'));
const cssSize = bytes(cssFiles);
const jsSize = bytes(jsFiles);

info.push(`pages: ${htmlFiles.length}`);
info.push(`CSS: ${(cssSize / 1024).toFixed(1)} KB in ${cssFiles.length} file(s)`);
info.push(`JS: ${(jsSize / 1024).toFixed(1)} KB in ${jsFiles.length} file(s)`);

if (cssSize > 120 * 1024) fail(`CSS exceeds 120 KB budget (${(cssSize / 1024).toFixed(1)} KB)`);
if (jsSize > 120 * 1024) fail(`JS exceeds 120 KB budget (${(jsSize / 1024).toFixed(1)} KB)`);

/* ---------------------------------------------------------------- report */

console.log('\nSite checks');
for (const line of info) console.log(`  · ${line}`);

if (warnings.length) {
  console.log(`\nWarnings (${warnings.length})`);
  for (const message of warnings) console.log(`  ! ${message}`);
}

if (errors.length) {
  console.log(`\nFAIL — ${errors.length} error(s)`);
  for (const message of errors) console.log(`  × ${message}`);
  process.exit(1);
}

console.log('\nPASS — all structural, metadata, link and ARIA checks passed.\n');
