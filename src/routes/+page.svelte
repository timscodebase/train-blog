<script lang="ts">
	import Placeholder from '$lib/components/hero/placeholder.svelte'
	import { formatDate } from '$lib/utils'
	import * as config from '$lib/config'

	let { data } = $props()
</script>

<svelte:head>
	<title>{config.title}</title>
</svelte:head>

<section>
	<Placeholder />
</section>

<section>
	<ul class="posts">
		{#each data.posts as post}
			<a href={post.slug}>
				<li class="post">
					<div>
						<img src={post.post_image_small} alt={post.description} />
					</div>
					<div>
						<h2 class="title">{post.title}</h2>
						<p class="date">{formatDate(post.date)}</p>
						<p class="description">{post.description}</p>
					</div>
				</li>
			</a>
		{/each}
	</ul>
</section>

<style>
	.posts {
		display: grid;
		gap: var(--size-7);

		.post {
			display: grid;
			gap: var(--size-3);
			grid-template-columns: 1fr;

			@media (min-width: 768px) {
				grid-template-columns: 1fr 1fr;
			}

			color: var(--brand);
			max-inline-size: var(--size-content-3);

			view-timeline-name: --revealing-post;
			view-timeline-axis: block;
			animation: linear reveal both;
			animation-timeline: --revealing-post;

			animation-range: entry 0% cover 10%;

			&:not(:last-child) {
				border-bottom: 1px solid var(--border);
				padding-bottom: var(--size-7);
			}

			.title {
				font-size: var(--font-size-fluid-3);
				text-transform: capitalize;
			}

			.date {
				color: var(--text-2);
			}

			.description {
				margin-top: var(--size-3);
			}
		}
	}

	a:hover {
		text-decoration: none;
	}

	@keyframes reveal {
		0% {
			opacity: 0;
			transform: translateX(-100%);
		}
		50% {
			opacity: 0;
		}
		100% {
			opacity: 1;
			transform: translateX(0);
		}
	}
</style>
