<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Empty from '#lib/components/Empty.svelte';
	import ProjectList from '#lib/components/ProjectList.svelte';
	import { projects } from '#lib/records.js';
</script>

<PageHeader title="Projects" description="Planned closed source projects for debugging, developer tooling, infrastructure and privacy." />
{#if projects.length}<ProjectList {projects} />
{:else}<Empty title="No projects listed yet" description="Project plans will appear here." />{/if}

