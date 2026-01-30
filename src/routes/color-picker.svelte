<script>
	import PaintBucket from '$svg/paint-bucket.svelte'
	import { color } from '$lib/color.svelte'

	const colors = [
		{ value: 'gray', name: 'Gray' },
		{ value: 'stone', name: 'Stone' },
		{ value: 'red', name: 'Red' },
		{ value: 'pink', name: 'Pink' },
		{ value: 'purple', name: 'Purple' },
		{ value: 'violet', name: 'Violet' },
		{ value: 'indigo', name: 'Indigo' },
		{ value: 'blue', name: 'Blue' },
		{ value: 'cyan', name: 'Cyan' },
		{ value: 'teal', name: 'Teal' },
		{ value: 'green', name: 'Green' },
		{ value: 'lime', name: 'Lime' },
		{ value: 'yellow', name: 'Yellow' },
		{ value: 'orange', name: 'Orange' },
		{ value: 'choco', name: 'Choco' },
		{ value: 'brown', name: 'Brown' },
		{ value: 'sand', name: 'Sand' },
		{ value: 'camo', name: 'Camo' },
		{ value: 'jungle', name: 'Jungle' }
	]

	$effect(() => {
		const color_select = document.getElementById('color-select')
		color_select?.addEventListener('change', (e) => {
			color.update(e.target?.value)
		})
	})
</script>

<div class="color-picker">
	<label for="color-select" aria-label="Color Picker"><PaintBucket /></label>
	<select name="colors" id="color-select">
		<option value=""><PaintBucket /> Color</option>
		{#each colors as { value, name }}
			<option {value}>{name}</option>
		{/each}
	</select>
</div>

<style>
	.color-picker {
		display: flex;
		width: 100%;
		align-items: center;
		gap: var(--size-3);
		margin-bottom: var(--size-3);

		select {
			min-width: 75px;
			background: transparent;
			text-align: end;
		}
	}
</style>
