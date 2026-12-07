<script lang="ts">
	import { resolve, asset } from '$app/paths';
	import { page } from '$app/state';
	import { Terminal } from '@lucide/svelte';
	import { absoluteUrl, links, pages, site } from '#lib/site.js';
	import '#lib/site.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	const current = $derived(pages.find((item) => item.path === page.url.pathname));
	const title = $derived(page.status >= 400 ? `Page unavailable | ${site.displayName}` :
		current?.path === '/' ? `${site.displayName} | ${site.role}` :
		`${current?.title ?? 'Portfolio'} | ${site.displayName}`);
	const description = $derived(current?.description ?? site.biography);
	const canonical = $derived(absoluteUrl(page.url.pathname));
	const structuredData = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: site.displayName,
		description: site.biography,
		url: absoluteUrl('/')
	}).replaceAll('<', '\\u003c');
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="theme-color" content="#100e10" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="en_GB" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	{#if canonical && page.status < 400}
		<link rel="canonical" href={canonical} />
		<meta property="og:url" content={canonical} />
	{/if}
	<link rel="icon" href={asset('favicon.svg')} type="image/svg+xml" />
	{@html '<script type="application/ld+json">' + structuredData + '</script>'}
</svelte:head>

<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
	<div class="shell header-inner">
		<a class="brand" href={resolve('/')}><Terminal size={19} aria-hidden="true" /> {site.displayName}<span>.</span></a>
		<nav aria-label="Main navigation">
			{#each pages as item}
				<a href={item.path} aria-current={page.url.pathname === item.path ? 'page' : undefined}>{item.title}</a>
			{/each}
		</nav>
	</div>
</header>

<main class="shell" id="main" tabindex="-1">
	{@render children()}
</main>

<footer class="site-footer">
	<div class="shell footer-inner">
		<a class="brand" href={resolve('/')}><Terminal size={16} aria-hidden="true" /> {site.displayName}<span>.</span></a>
		<div class="actions">
			{#each links as link}<a href={link.url}>{link.label}</a>{/each}
		</div>
	</div>
</footer>

