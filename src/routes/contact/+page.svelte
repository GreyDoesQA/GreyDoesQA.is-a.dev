<script lang="ts">
	import Empty from '#lib/components/Empty.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import { links, site } from '#lib/site.js';
</script>

<PageHeader title="Contact" description={`Public ways to get in touch with ${site.displayName}.`} />
{#if links.length}
	<ul class="records">
		{#each links as link}<li><a href={link.url}>{link.label}</a></li>{/each}
	</ul>
{:else}<Empty title="No public contact links yet" description="Contact links will appear here once they’re published." />{/if}

