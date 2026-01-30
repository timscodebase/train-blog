<script lang="ts">
	import Toggle from './toggle.svelte'
	import ColorPicker from './color-picker.svelte'
	import * as config from '$lib/config'
</script>

<header>
	<nav>
		<a href="/" class="title">
			<b>{config.title}</b>
		</a>

		<ul class="links">
			<li>
				<a href="/about">About</a>
			</li>
			<li>
				<a href="/contact">Contact</a>
			</li>
			<li>
				<a href="/rss.xml" target="_blank">RSS</a>
			</li>
		</ul>

		<div>
			<button class="menu-toggle" popovertarget="theme-menu">Theme</button>
			<div popover id="theme-menu">
				<ColorPicker />
				<Toggle />
			</div>
		</div>
	</nav>
</header>

<style>
	header {
		width: 100%;
		position: sticky;
		top: 5px;
		left: 0;
		z-index: 1000;
		padding: 0 var(--size-1);
		backdrop-filter: blur(8px);
		border-radius: var(--size-6);
		border: var(--surface-1) 1px solid;
		background: rgb(from var(--surface-3) r g b / 0.5);
		box-shadow: 3px 3px 3px rgb(from var(--surface-1) r g b / 0.5);

		@media (min-width: 768px) {
			padding: 0 var(--size-6);
		}
	}

	nav {
		position: relative;
		padding-block: var(--size-7);
		color: var(--brand);
		text-align: center;

		.title {
			font-size: 2.5rem;
		}

		@media (min-width: 768px) {
			display: flex;
			align-items: center;
			justify-content: space-between;
		}

		.links {
			display: flex;
			gap: var(--size-7);
			margin-block: var(--size-7);
			justify-content: space-around;

			@media (min-width: 768px) {
				margin-block: 0;
			}
		}

		a {
			color: inherit;
			text-decoration: none;
		}
	}

	.menu-toggle {
		anchor-name: --menu-toggle;
	}

	#theme-menu {
		position-anchor: --menu-toggle;
		top: anchor(--menu-toggle bottom);
		left: anchor(--menu-toggle left);
		color: var(--brand);
		padding: var(--size-3);
		backdrop-filter: blur(8px);
		border-radius: var(--size-6);
		border: var(--surface-1) 1px solid;
		background: rgb(from var(--surface-3) r g b / 0.5);
		box-shadow: 3px 3px 3px rgb(from var(--surface-1) r g b / 0.5);
	}
</style>
