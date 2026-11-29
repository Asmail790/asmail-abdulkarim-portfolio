import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

/**
 * Elements rendered inside posts. `MdxContent` passes this map to every
 * compiled MDX body, so everything below inherits the site's design tokens.
 */

const anchorClasses =
  "font-medium text-accent-strong underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

/** In-app links use client-side navigation; external ones open in a new tab. */
function Anchor({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/")) {
    return <Link href={href} className={anchorClasses} {...props} />;
  }

  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      className={anchorClasses}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      {...props}
    />
  );
}

/** Inline code gets a chip; fenced code keeps its `language-*` hook. */
function Code({ className, ...props }: ComponentPropsWithoutRef<"code">) {
  if (className?.includes("language-")) {
    return <code className={className} {...props} />;
  }

  return (
    <code
      className={`rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-strong-foreground ${
        className ?? ""
      }`}
      {...props}
    />
  );
}

function MdxImage({ src, alt = "", title }: ComponentPropsWithoutRef<"img">) {
  if (typeof src !== "string") return null;

  return (
    <Image
      src={src}
      alt={alt}
      title={title}
      width={0}
      height={0}
      sizes="100vw"
      className="mt-6 h-auto w-full rounded-xl border border-border"
    />
  );
}

function Table(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-left text-sm" {...props} />
    </div>
  );
}

const components: MDXComponents = {
  h1: (props) => (
    <h1
      className="mt-10 font-display text-3xl font-bold tracking-tight text-strong-foreground sm:text-4xl"
      {...props}
    />
  ),
  h2: (props) => (
    <h2
      className="mt-12 scroll-mt-24 font-display text-2xl font-bold tracking-tight text-strong-foreground sm:text-3xl"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="mt-8 scroll-mt-24 font-display text-xl font-semibold tracking-tight text-strong-foreground"
      {...props}
    />
  ),
  h4: (props) => (
    <h4 className="mt-6 font-semibold text-strong-foreground" {...props} />
  ),
  p: (props) => (
    <p className="mt-5 leading-8 text-body-foreground" {...props} />
  ),
  a: Anchor,
  ul: (props) => (
    <ul
      className="mt-5 list-disc space-y-2 pl-6 text-body-foreground marker:text-accent"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="mt-5 list-decimal space-y-2 pl-6 text-body-foreground marker:text-accent"
      {...props}
    />
  ),
  li: (props) => <li className="pl-1 leading-7" {...props} />,
  strong: (props) => (
    <strong className="font-semibold text-strong-foreground" {...props} />
  ),
  blockquote: (props) => (
    <blockquote
      className="mt-6 border-l-2 border-accent/60 pl-4 italic text-muted-foreground"
      {...props}
    />
  ),
  hr: (props) => <hr className="mt-10 border-border" {...props} />,
  pre: (props) => (
    <pre
      className="mt-6 overflow-x-auto rounded-xl border border-border bg-muted p-4 font-mono text-sm leading-6 text-strong-foreground"
      {...props}
    />
  ),
  code: Code,
  table: Table,
  th: (props) => (
    <th
      className="border-b border-border-strong pb-2 pr-4 font-semibold text-strong-foreground"
      {...props}
    />
  ),
  td: (props) => (
    <td
      className="border-b border-border py-2 pr-4 align-top text-body-foreground"
      {...props}
    />
  ),
  img: MdxImage,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
