import type { NextConfig } from "next";

// In dev, keep Velite's watcher running so edits under src/content/blog/ are
// recompiled. Production is deterministic instead: `npm run build` runs
// `velite` before `next build`. NODE_ENV is used because Next loads this config
// in a worker whose argv no longer contains the "dev" command.
if (process.env.NODE_ENV !== "production" && !process.env.VELITE_STARTED) {
  process.env.VELITE_STARTED = "1";
  void import("velite")
    .then(({ build }) => build({ watch: true, clean: false }))
    .catch((error) => console.error("[velite] watch failed:", error));
}

const nextConfig: NextConfig = {
  // Next.js enables StrictMode in dev by default, but React StrictMode's
  // double-invoked effects break @zag-js/dismissable (used by Ark UI's Dialog):
  // with lazyMount the dismissable never registers, so Escape/backdrop-click
  // don't close dialogs in dev. Disabling it keeps dev consistent with prod.
  reactStrictMode: false,
};

export default nextConfig;
