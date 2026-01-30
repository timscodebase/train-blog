<script lang="ts">
	import Footer from './footer.svelte'
	import Header from './header.svelte'
	import PageTransition from './transition.svelte'

	import 'open-props/style'
	import 'open-props/normalize'
	import 'open-props/buttons'
	import '../app.css'

	let { children, data } = $props()
</script>

<div class="layout">
	<Header />

	<main>
		<PageTransition url={data.url}>
			{@render children?.()}
		</PageTransition>
	</main>

	<Footer />
</div>

<style>
	.layout {
		/*max-inline-size: var(--size-content-3);*/
		position: relative;
		min-height: 100%;
		max-inline-size: 1440px;
		display: grid;
		grid-template-rows: auto 1fr auto;
		margin-inline: auto;
		padding-inline: var(--size-7);
		opacity: 1;

		@media (min-width: 1440px) {
			padding-inline: 0;
		}

		main {
			max-inline-size: 1000px;
			margin-inline: auto;
			padding-block: var(--size-6);
		}
	}
</style>
