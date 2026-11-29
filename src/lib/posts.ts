import { posts } from "#velite";

export type Post = (typeof posts)[number];

/** Published posts, newest first. Drafts never reach the UI. */
export const publishedPosts: Post[] = [...posts]
  .filter((post) => !post.draft)
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getPostBySlug(slug: string): Post | undefined {
  return publishedPosts.find((post) => post.slug === slug);
}
