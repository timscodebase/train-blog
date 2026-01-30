import { getPosts } from '$lib/posts'

/**
 * Loads the list of posts for the home page.
 * Optimized to use direct function calls instead of an internal fetch.
 */
export async function load() {
	const posts = await getPosts()
	return { posts }
}
