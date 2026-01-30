import { json } from '@sveltejs/kit'
import { getPosts } from '$lib/posts'

/**
 * API route to provide the list of posts as JSON.
 * Utilizes the shared getPosts utility for consistent data fetching.
 */
export async function GET() {
	try {
		const posts = await getPosts()
		return json(posts)
	} catch (e) {
		console.error('Error fetching posts for API:', e)
		return json({ error: 'Could not fetch posts' }, { status: 500 })
	}
}
