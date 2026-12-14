import { routes } from '../data/routes';
import { origin, base } from '../data/site';
export function GET() {
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      routes()
        .map(
          (r) => '<url><loc>' + origin + base + r.url.slice(1) + '</loc></url>',
        )
        .join('') +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
