<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { ArrowRight, ArrowUpRight, CodeXml, FolderCode } from '@lucide/svelte';
	import Empty from '#lib/components/Empty.svelte';
	import ProjectList from '#lib/components/ProjectList.svelte';
	import { projects } from '#lib/records.js';
	import { links, site } from '#lib/site.js';

	const featured = projects.filter((project) => project.featured);
</script>

<section class="hero">
	<div class="hero-art" style:--hero-image={`url("${asset('background.jpg')}")`}></div>
	<div class="hero-content">
		<p class="eyebrow"><CodeXml size={17} aria-hidden="true" /> {site.role}</p>
		<h1>{site.displayName}<span>.</span></h1>
		<p class="tagline">{site.tagline}</p>
		<div class="actions">
			<a class="button primary" href={resolve('/projects')}>View projects <ArrowRight size={16} aria-hidden="true" /></a>
			<a class="button" href={resolve('/about')}>About me</a>
		</div>
		{#if links.length}
			<ul class="socials">
				{#each links as link}<li><a href={link.url}>{link.label}</a></li>{/each}
			</ul>
		{/if}
	</div>
	<div class="avatar-frame">
		<img src={asset('grey.jpg')} width="400" height="400" alt="Illustrated avatar with cat ears and two-tone hair" />
	</div>
</section>

<section class="interest-strip" aria-label="Technical interests">
	<ul class="tags">
		{#each site.interests as interest}<li>{interest}</li>{/each}
	</ul>
</section>

<section class="home-section">
	<div class="section-heading">
		<h2><FolderCode size={22} aria-hidden="true" /> Featured projects</h2>
		<a href={resolve('/projects')}>All projects <ArrowUpRight size={15} aria-hidden="true" /></a>
	</div>
	{#if featured.length}<ProjectList projects={featured} />
	{:else}<Empty title="No featured projects yet" description="Projects will appear here when they’re ready to share." />{/if}
</section>

