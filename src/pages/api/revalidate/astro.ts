import type { APIRoute } from "astro";

export const prerender = false;

export const POST: APIRoute = async ({ cache, request }) => {
  const body = (await request.json().catch(() => ({}))) as {
    mode?: "tag" | "path";
    tag?: string;
    path?: string;
  };

  const mode = body.mode ?? "tag";
  const tag = (body.tag || "revalidate-demo").trim();
  const targetPath = (body.path || "/revalidate").trim();

  if (mode === "path") {
    await cache.invalidate({ path: targetPath });
  } else {
    await cache.invalidate({ tags: [tag] });
  }

  return Response.json(
    {
      ok: true,
      method: "Astro.cache (context.cache.invalidate)",
      mode,
      target: mode === "path" ? targetPath : tag,
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "private, no-store, max-age=0",
      },
    }
  );
};
