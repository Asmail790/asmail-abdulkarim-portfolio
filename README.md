# Portfolio

A modern portfolio website built with [Next.js](https://nextjs.org) (App Router), TypeScript, and Tailwind CSS. It features a landing page, about section, projects showcase, and contact form with responsive design and dark mode support.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — rebuild blog content, then create an optimized production build
- `npm run start` — start the production server
- `npm run content` — regenerate blog content without starting Next.js
- `npm run lint` — run ESLint

## Project Structure

- `src/app/` — Next.js App Router pages and layouts
- `src/components/` — Reusable React components (Navbar, Hero, About, Projects, Contact, Footer)
- `src/data/projects.ts` — Project, skill, and social link data
- `public/` — Static assets

## Writing Blog Posts

Posts are Markdown files in `src/content/blog/`. The file name becomes the URL: `my-post.mdx` is published at `/blog/my-post`.

```mdx
---
title: "Why Eridu Tech"
description: "Short summary shown on the blog list."
date: "2026-02-14"
tags: ["backend", "Typescript"]
---

## Heading

Body text.
```

| Field         | Required | Notes                                     |
| ------------- | -------- | ----------------------------------------- |
| `title`       | yes      | Card and page heading                     |
| `description` | yes      | Card summary and meta description         |
| `date`        | yes      | `YYYY-MM-DD`; drives sort order           |
| `tags`        | no       | Shown on the post page                    |
| `draft`       | no       | `true` hides the file without deleting it |

- `/blog` lists every published post; `/blog/<slug>` renders one.
- Frontmatter is validated by the Zod schema in `velite.config.ts`; a missing or malformed field fails `npm run build`.
- Velite compiles `src/content/blog/` into `.velite/` (gitignored). `npm run dev` watches it, `npm run build` rebuilds it first, and `npm run content` regenerates it on demand.
- Markdown/MDX elements are styled in `src/mdx-components.tsx`, so posts use the same design tokens as the rest of the site. Components used in a post must be registered there — `import` statements inside a post are not supported, because each body is compiled to a standalone function.
- New files are picked up in development without restarting the server.

## Customization

- **Personal details**: Update your name, bio, and links in `src/components/` and `src/data/projects.ts`.
- **Profile image**: Replace `public/avatar.svg` with your own photo (keep the same filename or update the `src` in `src/components/hero.tsx`).
- **Projects**: Edit the `projects` array in `src/data/projects.ts`.
- **Skills**: Edit the `skills` and `marqueeItems` arrays in `src/data/projects.ts`.
- **Email**: Replace `hello@example.com` in `src/data/projects.ts` and `src/components/contact.tsx`.
- **Theme**: Custom colors/animations live in `src/app/globals.css` (gradient accents, keyframes, grid background).

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
