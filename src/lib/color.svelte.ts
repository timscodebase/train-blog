import { browser } from '$app/environment'

class Color {
	current = $state(browser && localStorage.getItem('data-theme'))

	update = (newColor: string) => {
		document.documentElement.setAttribute('data-theme', newColor)
		localStorage.setItem('data-theme', newColor)
		this.current = newColor
	}
}

export const color = new Color()
