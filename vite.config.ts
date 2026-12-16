// @leadconnector/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only, jsxSource fallback + tailwind config), @tanstack/devtools-vite source injection (data-tsd-source, dev-only),
//     HMR gate/flush, dev-server bridge controls, server diagnostics, lightningcss, and sandbox detection
//     (secure host allowlist, port/strictPort, watch ignores, and HMR overlay policy).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@leadconnector/vite-tanstack-config";

// ── Permanent (301) redirects ──────────────────────────────────────────────
// 1. Legacy URLs from the previous website, only where a genuinely equivalent
//    page exists today. Legacy URLs with no equivalent (reviews, blog,
//    interior staining, individual articles) are left alone and keep
//    returning 404. Do not add a catch-all or homepage redirect for them.
// 2. Trailing-slash variants of live pages, sent straight to the canonical
//    no-slash URL in one 301 hop (the router's own slash redirect is a 307).
// Each source is registered with and without a trailing slash so a legacy
// URL never takes two hops. Applied on Vercel builds (Nitro → config.json).
const LEGACY_REDIRECTS: Record<string, string> = {
  "/services/painting-interior": "/services/interior-painting",
  "/services/painting-exterior": "/services/exterior-painting",
  "/services/staining-exterior": "/services/fence-deck-staining",
  "/showcases": "/our-work",
  // No services index or residential page exists now; the homepage is the
  // residential painting overview and services hub.
  "/services": "/",
  "/services/residential-painting": "/",
};
const LIVE_PATHS = [
  "/about",
  "/our-work",
  "/contact",
  "/service-areas",
  "/services/interior-painting",
  "/services/exterior-painting",
  "/services/fence-deck-staining",
  "/services/drywall-repair",
  "/services/power-washing",
];
const REDIRECT_RULES: Record<string, { redirect: { to: string; status: number } }> = {};
for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
  REDIRECT_RULES[from] = { redirect: { to, status: 301 } };
  REDIRECT_RULES[`${from}/`] = { redirect: { to, status: 301 } };
}
for (const path of LIVE_PATHS) {
  REDIRECT_RULES[`${path}/`] = { redirect: { to: path, status: 301 } };
}

export default defineConfig({
  // Vercel deploys need Nitro's "vercel" output. It is only enabled when the
  // build runs on Vercel (or with DEPLOY_TARGET=vercel) so local builds stay simple.
  nitro: {
    ...(process.env["VERCEL"] || process.env["DEPLOY_TARGET"] === "vercel"
      ? { preset: "vercel" }
      : {}),
    routeRules: REDIRECT_RULES,
  },
  // Browser errors stay in the trusted parent-frame console-log flow;
  // do not expose the bridge collector on the public sandbox tunnel.
  devServerBridge: { errorCollector: false },
  // Dev-only diagnostics logger. It patches a line in @tanstack/start-server-core
  // that the patched (>= 1.169.39) releases no longer contain, which crashes the dev
  // server. Production builds are unaffected; remove this once the config package
  // supports the patched server-core.
  serverFnErrorLogger: false,
  // Do not set server.hmr.timeout — Vite 8 deprecated those websocket fields
  // (use server.ws.*). Overlay/host/port are package-owned; default WS timeout is 30s.
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
