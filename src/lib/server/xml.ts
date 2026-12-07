const entities: Record<string, string> = {
	'&': '&amp;',
	'<': '&lt;',
	'>': '&gt;',
	'"': '&quot;',
	"'": '&apos;'
};

export function escapeXml(value: string) {
	return value.replace(/[&<>"']/g, (character) => entities[character]);
}

export function xmlResponse(body: string, contentType = 'application/xml') {
	return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' + body, {
		headers: { 'content-type': contentType + '; charset=utf-8' }
	});
}

