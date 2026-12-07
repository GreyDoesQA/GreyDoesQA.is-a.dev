<script lang="ts">
	import { resolve } from '$app/paths';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import { site } from '#lib/site.js';
</script>

<PageHeader title="About" description={site.biography} />
<section class="prose">
	<h2>What I’m interested in</h2>
	<p>I like tracing a failure back to the assumption that caused it. That might mean reading a stack trace, checking what a service actually returned, or working out which part of the infrastructure disagrees with the rest.</p>
	<ul class="tags" aria-label="Technical interests">
		{#each site.interests as interest}<li>{interest}</li>{/each}
	</ul>
	<p>Public findings belong in <a href={resolve('/bug-reports')}>bug reports</a>.</p>
</section>

