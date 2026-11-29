import type { Metadata } from "next";
import Link from "next/link";
import { BlogHeader } from "@/components/blog";
import { allPortfolios } from "@/data/portfolios";
import { publishedPosts } from "@/lib/posts";

const { profile } = allPortfolios["software-engineer"];

export const metadata: Metadata = {
  title: `Blog | ${profile.firstName} ${profile.lastName}`,
  description: "Write-ups on the problems I solve and the tools I build.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = publishedPosts;

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <BlogHeader />
      <div className="mt-12">
        <p className="font-mono text-sm font-medium text-accent">Blog</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Technical Writings
        </h1>
        <p className="mt-4 max-w-2xl text-body-foreground">
          Write-ups on the problems I solve and the tools I build.
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="mt-12 text-muted-foreground">No posts yet.</p>
      ) : (
        <ul className="mt-12 space-y-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-lg hover:shadow-accent/10"
              >
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
                  <time dateTime={post.publishedAt}>{post.dateLabel}</time>
                  <span aria-hidden>·</span>
                  <span>{post.readingTime} min read</span>
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-strong-foreground">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-7 text-body-foreground">
                  {post.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong transition-colors group-hover:text-accent">
                  Read post
                  <span
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
