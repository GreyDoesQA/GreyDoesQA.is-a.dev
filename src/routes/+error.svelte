<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import PageHeader from '#lib/components/PageHeader.svelte';
</script>

<PageHeader title={String(page.status)} description={page.error?.message ?? 'Page unavailable'} />
<a class="button" href={resolve('/')}>Back to home</a>

