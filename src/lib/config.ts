import { dev } from '$app/environment'

export const title = 'Train Blog'
export const description = 'SvelteKit blog built on an Amtrak train to CA'
export const url = dev ? 'http://localhost:5173' : 'https://www.tim-smith-solutions.tech/'

export const contact = {
	name: 'Timothy Smith',
	address: `East Bay, CA`,
	phone: '415-694-3568'
}
