export type Categories = 'sveltekit' | 'svelte'

export type Post = {
	title: string
	slug: string
	description: string
	date: string
	categories: Categories[]
	published: boolean
	author_name: string
	author_image: string
	post_image: string
	post_image_small: string
}
