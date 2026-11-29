import { createElement, type ComponentType } from "react";
import type { MDXComponents } from "mdx/types";
import * as runtime from "react/jsx-runtime";
import { useMDXComponents } from "@/mdx-components";

type CompiledMdx = ComponentType<{ components?: MDXComponents }>;

/**
 * Velite stores MDX as a compiled `function-body` string, which expects the JSX
 * runtime as its first argument. Content comes from local files only.
 *
 * Results are cached per code string so the body is evaluated once per post
 * rather than on every render.
 */
const compiled = new Map<string, CompiledMdx>();

function getMdxComponent(code: string): CompiledMdx {
  const cached = compiled.get(code);
  if (cached) return cached;

  const factory = new Function(code) as (options: object) => {
    default: CompiledMdx;
  };
  const Component = factory({ ...runtime }).default;
  compiled.set(code, Component);
  return Component;
}

export function MdxContent({ code }: { code: string }) {
  // createElement (rather than <Content />) keeps the lint rule for
  // components-created-during-render happy; the cached component is stable.
  return createElement(getMdxComponent(code), {
    components: useMDXComponents(),
  });
}
