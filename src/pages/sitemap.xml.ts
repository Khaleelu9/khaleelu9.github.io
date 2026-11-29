import type { APIRoute } from 'astro';

/** Every public page, in the order a visitor is likely to explore. */
const pages = [
  '/',
  '/about',
  '/experience',
  '/skills',
  '/projects',
  '/interests',
  '/contact',
  '/cv',
  '/privacy',
  '/terms',
];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://khaleelu9.github.io');
  const urls = pages
    .map((page) => {
      const loc = new URL(page, base).href;
      return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>monthly</changefreq>\n  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
