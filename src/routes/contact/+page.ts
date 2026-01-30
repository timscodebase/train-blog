export const prerender = true
import * as config from '$lib/config.js'

export async function load() {
	return {
		contact: config.contact
	}
}
