export const site = {
	displayName: 'Grey',
	role: 'Closed Source Developer',
	biography: 'I’m Grey, a closed source developer interested in software, infrastructure and figuring out why things break.',
	tagline: 'I write software, break things, and occasionally discover that other people’s software is already broken.',
	websiteUrl: '',
	githubUsername: 'GreyDoesQA',
	twitterUsername: 'GreyDoesQA',
	contactEmail: '',
	interests: ['Software development', 'Debugging', 'Infrastructure', 'Technical QA'],
	socialLinks: [] as { label: string; url: string }[]
};

export const links = [
	...(site.githubUsername ? [{ label: 'GitHub', url: 'https://github.com/' + site.githubUsername }] : []),
	...(site.twitterUsername ? [{ label: 'Twitter / X', url: 'https://x.com/' + site.twitterUsername }] : []),
	...(site.contactEmail ? [{ label: 'Email', url: 'mailto:' + site.contactEmail }] : []),
	...site.socialLinks
];

export const pages = [
	{ path: '/', title: 'Home', description: site.tagline },
	{ path: '/about', title: 'About', description: site.biography },
	{ path: '/projects', title: 'Projects', description: 'Planned closed source software projects.' },
	{ path: '/bug-reports', title: 'Bug reports', description: 'Public software bug reports and their outcomes.' },
	{ path: '/contact', title: 'Contact', description: 'Public ways to get in touch with ' + site.displayName + '.' }
];

export function absoluteUrl(path: string) {
	return site.websiteUrl ? new URL(path, site.websiteUrl).href : undefined;
}

