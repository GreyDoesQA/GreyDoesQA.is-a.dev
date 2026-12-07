import { Activity, FileSearch, MailWarning, Network, ScanLine, ShieldCheck } from '@lucide/svelte';

export type Project = {
	name: string;
	description: string;
	languages: string[];
	category: string;
	icon: typeof Activity;
	status: string;
	featured: boolean;
};

export type BugReport = {
	title: string;
	service: string;
	date: string;
	description: string;
	errors?: string[];
	status: 'Reported' | 'Acknowledged' | 'Investigating' | 'Resolved' | 'No response';
	publicUrl: string;
	screenshots?: { src: string; alt: string }[];
	resolution?: string;
};

export const projects: Project[] = [
	{
		name: 'Faultline',
		description: 'An HTTP diagnostics toolkit to trace request failures across infrastructure layers by inspecting headers, redirects, TLS settings, DNS resolution and unexpected responses.',
		category: 'Debugging & Diagnostics',
		languages: ['TypeScript', 'Rust'],
		icon: ScanLine,
		status: 'Planned',
		featured: true
	},
	{
		name: 'Nulltrace',
		description: 'A local log analyser to find recurring errors, group related stack traces and filter noisy logs without sending sensitive data to external services.',
		category: 'Developer Tooling',
		languages: ['Rust'],
		icon: FileSearch,
		status: 'Planned',
		featured: true
	},
	{
		name: 'Greywatch',
		description: 'A private monitoring platform to track endpoint availability, response latency, certificate expiry and unexpected HTTP response changes.',
		category: 'Infrastructure',
		languages: ['Go', 'TypeScript'],
		icon: Activity,
		status: 'Planned',
		featured: true
	},
	{
		name: 'Deadletter',
		description: 'A private webhook debugging environment to capture, inspect and replay failed deliveries while diagnosing integration failures.',
		category: 'Backend Development',
		languages: ['TypeScript', 'SQLite'],
		icon: MailWarning,
		status: 'Planned',
		featured: false
	},
	{
		name: 'Drift',
		description: 'A DNS diagnostics utility to compare responses across resolvers, spot inconsistent records and investigate propagation issues.',
		category: 'Networking',
		languages: ['Go'],
		icon: Network,
		status: 'Planned',
		featured: false
	},
	{
		name: 'Silhouette',
		description: 'A website privacy inspection tool to flag unnecessary third-party requests, tracking scripts, external dependencies and headers that may expose information.',
		category: 'Security & Privacy',
		languages: ['Rust', 'TypeScript'],
		icon: ShieldCheck,
		status: 'Planned',
		featured: false
	}
];
export const bugReports: BugReport[] = [];

