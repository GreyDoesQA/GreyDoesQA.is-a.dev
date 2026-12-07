const formatter = new Intl.DateTimeFormat('en-GB', {
	dateStyle: 'long',
	timeZone: 'UTC'
});

export function formatDate(date: string) {
	return formatter.format(new Date(date));
}

