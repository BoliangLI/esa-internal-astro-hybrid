import type { APIRoute } from "astro";

export const prerender = false;

export const POST: APIRoute = async ({ cache, request }) => {
  const body = (await request.json().catch(() => ({}))) as {
    mode?: "tag" | "path";
    tag?: string;
    tags?: string[];
    path?: string;
    paths?: string[];
  };

  const mode = body.mode ?? "tag";
  const tags = (
    Array.isArray(body.tags) && body.tags.length > 0
      ? body.tags
      : [body.tag || "revalidate-demo"]
  )
    .map((item) => String(item).trim())
    .filter(Boolean);
  const paths = (
    Array.isArray(body.paths) && body.paths.length > 0
      ? body.paths
      : [body.path || "/revalidate"]
  )
    .map((item) => String(item).trim())
    .filter(Boolean);

  if (mode === "path") {
    for (const p of paths) {
      await cache.invalidate({ path: p });
    }
  } else {
    await cache.invalidate({ tags });
  }

  return Response.json(
    {
      ok: true,
      method: "Astro.cache (context.cache.invalidate)",
      mode,
      target: mode === "path" ? (paths.length === 1 ? paths[0] : paths) : tags,
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "private, no-store, max-age=0",
      },
    }
  );
};
