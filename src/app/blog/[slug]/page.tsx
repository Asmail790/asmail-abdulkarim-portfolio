import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogHeader, MdxContent } from "@/components/blog";
import { getPostBySlug, publishedPosts } from "@/lib/posts";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return publishedPosts.map((post) => ({ slug: post.slug }));
}

// Only the files that exist at build time are reachable.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: `${post.title} | Blog`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <BlogHeader />

      <article className="mt-12">
        <Link
          href="/blog"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
        >
          ← All posts
        </Link>

        <header className="mt-6">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
            <time dateTime={post.publishedAt}>{post.dateLabel}</time>
            <span aria-hidden>·</span>
            <span>{post.readingTime} min read</span>
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-strong-foreground sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-8 text-body-foreground">
            {post.description}
          </p>
          {post.tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border bg-muted px-3 py-1 font-mono text-xs text-muted-foreground"
                >
                  #{tag}
                </li>
              ))}
            </ul>
          )}
        </header>

        <div className="mt-10 border-t border-border pt-2">
          <MdxContent code={post.body} />
        </div>
      </article>
    </main>
  );
}
