import type { APIRoute } from "astro";

export const prerender = false;

const FEED_TAGS: Record<string, string[]> = {
  catalog: ["rev-shared", "rev-group-a", "rev-data"],
  pricing: ["rev-shared", "rev-group-b", "rev-data"],
  query: ["rev-shared", "rev-qs", "rev-data"],
  control: ["rev-control"],
};

export const GET: APIRoute = ({ params, request, cache }) => {
  const name = params.name || "";
  const tags = FEED_TAGS[name];
  if (!tags) {
    return Response.json(
      { error: `Unknown feed: ${name}` },
      { status: 404, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  cache.set({
    maxAge: 60,
    swr: 120,
    tags,
  });

  const url = new URL(request.url);
  const query = Object.fromEntries(url.searchParams.entries());

  return Response.json({
    feed: name,
    generationId: crypto.randomUUID().slice(0, 8),
    generatedAt: new Date().toISOString(),
    query,
    tags,
  });
};
