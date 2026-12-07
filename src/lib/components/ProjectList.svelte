<script lang="ts">
	import { LockKeyhole } from '@lucide/svelte';
	import type { Project } from '#lib/records.js';
	let { projects }: { projects: Project[] } = $props();
</script>

<ul class="records">
	{#each projects as project}
		<li>
			<div class="project-header">
				<span class="project-icon"><project.icon size={19} aria-hidden="true" /></span>
				<div>
					<h3>{project.name}</h3>
					<p class="project-category">{project.category}</p>
				</div>
				<span class="project-visibility"><LockKeyhole size={13} aria-hidden="true" /> Closed source</span>
			</div>
			<p>{project.description}</p>
			<ul class="tags" aria-label="Project details">
				{#each [project.status, ...project.languages] as label}
					<li>{label}</li>
				{/each}
			</ul>
		</li>
	{/each}
</ul>

