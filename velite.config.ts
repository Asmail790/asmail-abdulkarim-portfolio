import { defineCollection, defineConfig, s } from "velite";

const WORDS_PER_MINUTE = 200;

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const posts = defineCollection({
  name: "Post",
  pattern: "**/*.mdx",
  schema: s
    .object({
      title: s.string().max(99),
      description: s.string().max(999),
      date: s.isodate(),
      tags: s.array(s.string()).default([]),
      draft: s.boolean().default(false),
      slug: s.path(),
      /** Compiled MDX, rendered by `MdxContent`. */
      body: s.mdx(),
      toc: s.toc(),
      /** Raw Markdown, only used to estimate reading time. */
      raw: s.raw(),
    })
    .transform(({ raw, ...post }) => ({
      ...post,
      publishedAt: post.date.slice(0, 10),
      dateLabel: dateFormatter.format(new Date(post.date)),
      readingTime: Math.max(
        1,
        Math.round(
          raw.trim().split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE,
        ),
      ),
    })),
});

export default defineConfig({
  root: "src/content/blog",
  output: {
    data: ".velite",
    clean: true,
  },
  collections: { posts },
});
