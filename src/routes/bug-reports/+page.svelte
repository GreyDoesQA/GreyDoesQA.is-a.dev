<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Empty from '#lib/components/Empty.svelte';
	import { formatDate } from '#lib/date.js';
	import { bugReports } from '#lib/records.js';
</script>

<PageHeader title="Bug reports" description="Public reports on software failures and what happened after they were filed." />
{#if bugReports.length}
	<ul class="records">
		{#each bugReports as report}
			<li>
				<article>
					<p class="meta">{report.service} · <time datetime={report.date}>{formatDate(report.date)}</time></p>
					<h2>{report.title}</h2>
					<p>{report.description}</p>
					<p><strong>Status</strong> · {report.status}</p>
					{#if report.errors?.length}
						<ul class="tags" aria-label="Observed errors">
							{#each report.errors as message}<li><code>{message}</code></li>{/each}
						</ul>
					{/if}
					{#each report.screenshots ?? [] as screenshot}
						<img class="report-image" src={screenshot.src} alt={screenshot.alt} loading="lazy" />
					{/each}
					{#if report.resolution}<h3>Resolution</h3><p>{report.resolution}</p>{/if}
					<a href={report.publicUrl}>Original public report</a>
				</article>
			</li>
		{/each}
	</ul>
{:else}<Empty title="No public reports yet" description="Public reports and their resolution notes will appear here." />{/if}

