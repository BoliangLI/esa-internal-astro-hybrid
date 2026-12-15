# ESA Astro Hybrid Rendering Template

A hybrid rendering reference template built with Astro 7 and `@alicloud-esa/astro` for Alibaba Cloud ESA Pages.

## Routes Included

| Route | Strategy | Mechanism |
| --- | --- | --- |
| `/` | SSG | Default static prerendering with inline API probe |
| `/framework` | Framework features | Click the React/Vue/Svelte counters, read Markdown and MDX entries, submit an Astro Action, and compare the middleware request ID with the response header |
| `/ssg` | SSG | Build-time static HTML output |
| `/isr` | ISR (Cache) | Astro 7 native `Astro.cache.set({ maxAge: 10, swr: 60, tags: ["isr-demo"] })` backed by `@alicloud-esa/astro/cache` |
| `/isr-route` | ISR (Route) | Declarative `adapter: esa({ isr: { routes: { "/isr-route": { expiration: 10, swr: 60, tags: ["isr-route-demo"] } } } })` |
| `/ssr` | SSR | `export const prerender = false`, live headers and query parameters |
| `/streaming` | Streaming | Inline HTML streaming chunks + Astro Server Island (`server:defer`) |
| `/image` | Image | `astro:assets` (`/_image`) proxied to ESA PCG image optimization |
| `/api-demo` | API Routes | Interactive workbench for `GET /api/time` and `POST /api/echo` |
| `/session` | Astro Session | Built-in `Astro.session` API automatically backed by `@alicloud-esa/astro` PCG session storage |

## Development

Use Node.js 22.23.4+ (Node.js 24 recommended).

```bash
npm ci
npm run dev
```

## ESA PCG Build & Local Preview

```bash
npx pcg build --framework astro
npx pcg serve --port 3000
```

## Refresh `/revalidate`

The page has a 60-second TTL and one application tag, `revalidate-demo`.
Each method has its own card with **Refresh by URL** and **Refresh by Tag**.
The page checks the same URL without cookies on load and during refresh.
**Age** shows the latest response header in seconds, or `—` if absent.
The active card shows the old and new generation IDs when they differ.

- **Astro · cache.invalidate()** sends `POST /api/revalidate/astro` with
  `{"mode":"path"}` or `{"mode":"tag"}`. The server calls
  `await cache.invalidate({ path: '/revalidate' })` or `await cache.invalidate({ tags: ['revalidate-demo'] })`.
  Only the demo page and its tag can be invalidated. Protect this endpoint before production use.
- **@alicloud-esa/functions** calls `revalidateByPath('/revalidate')` or
  `revalidateByTag('revalidate-demo')` on the server. This public demo only
  accepts these two operations. Protect this endpoint before production use.
- **Webhook** requires a server-side `ESA_REVALIDATE_TOKEN`. Enter it only
  on a trusted deployment over HTTPS. To call from a trusted process, set
  `ORIGIN` to the site origin and run either command below.

```sh
curl -X POST "$ORIGIN/__esa_revalidate" -H "x-revalidate-token: $ESA_REVALIDATE_TOKEN" -H 'Content-Type: application/json' -d '{"paths":["/revalidate"]}'
curl -X POST "$ORIGIN/__esa_revalidate" -H "x-revalidate-token: $ESA_REVALIDATE_TOKEN" -H 'Content-Type: application/json' -d '{"tags":["revalidate-demo"]}'
```
