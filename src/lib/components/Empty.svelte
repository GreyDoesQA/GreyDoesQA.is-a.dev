<script lang="ts">
	import { Terminal } from '@lucide/svelte';
	let { title, description }: { title: string; description: string } = $props();
</script>

<div class="empty">
	<span class="empty-icon"><Terminal size={19} aria-hidden="true" /></span>
	<div><h3>{title}</h3><p>{description}</p></div>
</div>

