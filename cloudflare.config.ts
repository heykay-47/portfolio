import { defineConfig, triggers } from "cf/config";

// Assets-only Worker serving the Next.js static export in ./out.
// Workers Builds deploys each push to main (`pnpm build`, then `cf deploy ./out`).
// The apex (krithik.dev) and plain-http requests are 308-redirected to
// https://www.krithik.dev by a zone Redirect Rule before reaching this Worker.
export default defineConfig({
  worker: {
    name: "portfolio",
    compatibilityDate: "2026-12-10",
    assets: {
      notFoundHandling: "404-page",
    },
    // Version/preview URLs on workers.dev for branch builds; the production
    // workers.dev route stays off so the site has one canonical host.
    previewUrls: true,
    triggers: [triggers.fetch({ pattern: "www.krithik.dev/*", zone: "krithik.dev" })],
  },
});
