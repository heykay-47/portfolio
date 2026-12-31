# Portfolio

Built with next.js, [shadcn/ui](https://ui.shadcn.com/), and [magic ui](https://magicui.design/), deployed as a static site on Cloudflare Workers.

# Features

- Setup only takes a few minutes by editing the [single config file](./src/data/resume.tsx)
- Built using Next.js 14, React, Typescript, Shadcn/UI, TailwindCSS, Framer Motion, Magic UI
- Responsive for different devices
- Static export served from Cloudflare Workers Static Assets (free tier)

## Motion accessibility

Decorative animations remain enabled when a device requests reduced motion. The fixed navigation dock can pause and resume the continuous banner-border and grid effects; short reveal animations remain active. This is an intentional accessibility exception.

# Getting Started Locally

1. Clone this repository to your local machine:

   ```bash
   git clone https://github.com/heykay-47/portfolio
   ```

2. Move to the cloned directory

   ```bash
   cd portfolio
   ```

3. Install dependencies:

   ```bash
   pnpm install
   ```

4. Start the local Server:

   ```bash
   pnpm dev
   ```

5. Open the [Config file](./src/data/resume.tsx) and make changes

# Deploying

The site is a Next.js static export (`output: "export"`) served by an assets-only Cloudflare Worker named `portfolio`. Configuration lives in [`cloudflare.config.ts`](./cloudflare.config.ts) and response headers in [`public/_headers`](./public/_headers).

Pushing to `main` deploys production: Cloudflare Workers Builds runs `pnpm build`, then `cf deploy ./out`. Do not run `cf deploy` by hand, because it ships files that nobody has committed.

`pnpm build` exports the site, checks types, runs the linter and then runs the tests. `pnpm verify [commit]` runs the same build on a commit in a clean checkout. `pnpm install` sets up a pre-push hook that does this for the tip of each pushed branch, unless `core.hooksPath` is already set. The hook does not run from a checkout that predates it.

Outside the repository, the `krithik.dev` zone holds a proxied `www` record served by the Worker route `www.krithik.dev/*`. A zone Redirect Rule sends `krithik.dev` and plain-http requests to `https://www.krithik.dev` with a 308.

# License

Licensed under the [MIT license](https://github.com/heykay-47/portfolio/blob/main/LICENSE.md).
