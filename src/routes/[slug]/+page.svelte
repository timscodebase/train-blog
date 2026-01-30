<script lang="ts">
	import { formatDate } from '$lib/utils'

	let { data } = $props()
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.meta.title} />
	{#if data.meta.post_image}
		<meta property="og:image" content={data.meta.post_image} />
	{/if}
</svelte:head>

<article>
	<hgroup>
		<h1>{data.meta.title}</h1>
		{#if data.meta.post_image}
			<img src={data.meta.post_image} alt={data.meta.description} />
		{/if}
		<p>Published at {formatDate(data.meta.date)}</p>
	</hgroup>

	<div class="tags">
		{#each data.meta.categories as category}
			<span class="surface-4">&num;{category}</span>
		{/each}
	</div>

	<div class="prose">
		<data.content />
	</div>

	<footer>
		{#if data.meta.author_image}
			<img src={data.meta.author_image} alt={`Author: ${data.meta.author_name} image`} />
		{/if}
		<p>{data.meta.author_name}</p>
	</footer>
</article>

<style>
	article {
		max-inline-size: var(--size-content-3);
		margin-inline: auto;

		hgroup img {
			padding-bottom: var(--size-3);
		}

		h1 {
			text-transform: capitalize;
			color: var(--brand);
		}

		h1 + p {
			margin-top: var(--size-2);
			color: var(--text-2);
		}

		.tags {
			display: flex;
			gap: var(--size-3);
			margin-top: var(--size-7);

			> * {
				padding: var(--size-2) var(--size-3);
				border-radius: var(--radius-round);
			}
		}

		footer {
			padding: var(--size-6) 0;
			display: flex;
			gap: var(--size-3);
			align-items: center;

			img {
				border-radius: 999px;
				height: 100px;
				border: var(--brand) 8px solid;
			}
		}
	}
</style>
