import Link from "next/link";
import { ThemeToggle } from "@/components/navbar/theme-toggle";

/** Shared top bar for the blog area: back to the portfolio plus theme toggle. */
export function BlogHeader() {
  return (
    <header className="flex items-center justify-between gap-4">
      <Link
        href="/main#writings"
        className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
      >
        <span
          aria-hidden
          className="transition-transform group-hover:-translate-x-0.5"
        >
          ←
        </span>
        Back to portfolio
      </Link>
      <ThemeToggle />
    </header>
  );
}
