import type { APIRoute } from 'astro';
import { albums } from '../data/albums';

// Sitemap für Suchmaschinen. Funktioniert, sobald `site` in astro.config.mjs gesetzt ist.
export const GET: APIRoute = ({ site }) => {
	const base = site ? new URL(import.meta.env.BASE_URL, site).href.replace(/\/$/, '') : '';
	const urls = site ? [`${base}/`, `${base}/portfolio/`, ...albums.map((a) => `${base}/portfolio/${a.slug}/`)] : [];
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
		.map((u) => `  <url><loc>${u}</loc></url>`)
		.join('\n')}\n</urlset>\n`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
