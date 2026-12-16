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
ISR probes, page checks and refresh requests use `credentials: 'same-origin'`
so the browser can send the site's access cookies.
While visible, the page checks the same URL on load and every
2 seconds. It checks immediately when you return to the tab. Manual refresh
pauses idle polling and checks the generation ID every 1.5 seconds up to 12 times.
**Age** shows the latest response header in seconds, or `—` if absent.
The active card shows the old and new generation IDs when they differ.

Each button also samples two read-only pages before and after the request.
Compare generation IDs within one 60-second cache window. Natural expiry can
also change an ID. A dash or an unavailable result is not a cache hit.

| Page | Cache-Tag | Refresh by URL | Refresh by Tag |
| --- | --- | --- | --- |
| `/revalidate` | `revalidate-demo` | changes | changes |
| `/revalidate-shared` | `revalidate-demo` | unchanged | changes |
| `/revalidate-control` | `revalidate-control` | unchanged | unchanged |


- **Astro · cache.invalidate()** sends `POST /api/revalidate/astro` with
  `{"mode":"path"}` or `{"mode":"tag"}`. The server calls
  `await cache.invalidate({ path: '/revalidate' })` or `await cache.invalidate({ tags: ['revalidate-demo'] })`.
  The allowed targets are `/revalidate` and its shared tag. Protect this endpoint before production use.
- **@alicloud-esa/functions** calls `revalidateByPath('/revalidate')` or
  `revalidateByTag('revalidate-demo')` on the server. This public demo only
  accepts these two operations. Protect this endpoint before production use.
- **Webhook** prefills the editable header with `local-purge-token`. This value
  is public. Use it for `ESA_REVALIDATE_TOKEN` only on isolated demos where
  visitors may purge caches. Keep production tokens out of browser code.
  To test with curl, set `ORIGIN` and `ESA_REVALIDATE_TOKEN` in your shell.

```sh
curl -X POST "$ORIGIN/__esa_revalidate" -H "x-revalidate-token: $ESA_REVALIDATE_TOKEN" -H 'Content-Type: application/json' -d '{"paths":["/revalidate"]}'
curl -X POST "$ORIGIN/__esa_revalidate" -H "x-revalidate-token: $ESA_REVALIDATE_TOKEN" -H 'Content-Type: application/json' -d '{"tags":["revalidate-demo"]}'
```
