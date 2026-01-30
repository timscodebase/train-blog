<script>
	import Hero from './hero.svelte'
</script>

<Hero>
	<div class="placeholder"></div>
</Hero>

<style>
	.placeholder {
		width: 100%;
		aspect-ratio: 16 / 4;
		padding: 0 var(--size-6);
		margin-bottom: var(--size-6);
		border-radius: var(--size-6);
		border: var(--surface-1) 1px solid;
		box-shadow: 3px 3px 3px rgb(from var(--surface-1) r g b / 0.5);
		background: linear-gradient(0.35turn, var(--brand) 05%, var(--surface-1) 90%);
	}
</style>
