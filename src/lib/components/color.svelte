<script lang="ts">
	type Props = {
		color: string
	}

	let { color } = $props() as Props
</script>

<div style={`--color: ${color}`}></div>

<style>
	div {
		width: 24px;
		height: 24px;
		background: var(--color);
		border: 1px solid var(--brand);
	}
</style>
