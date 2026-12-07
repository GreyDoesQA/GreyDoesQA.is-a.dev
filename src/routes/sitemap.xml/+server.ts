import { absoluteUrl, pages } from '#lib/site.js';
import { escapeXml, xmlResponse } from '#lib/server/xml.js';

export const prerender = true;

export function GET() {
	const paths = pages.map(({ path }) => path);
	const locations = paths.flatMap((path) => {
		const url = absoluteUrl(path);
		return url ? ['<url><loc>' + escapeXml(url) + '</loc></url>'] : [];
	});
	return xmlResponse('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
		locations.join('\n') + '</urlset>');
}

