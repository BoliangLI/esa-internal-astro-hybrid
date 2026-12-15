import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async ({ request, cache }) => {
  const body = await request.json().catch(() => null);
  if (body?.mode === 'path') {
    await cache.invalidate({ path: '/revalidate' });
  } else if (body?.mode === 'tag') {
    await cache.invalidate({ tags: ['revalidate-demo'] });
  } else {
    return Response.json({ error: 'Expected path or tag' }, { status: 400 });
  }

  return Response.json({ ok: true }, { headers: { 'Cache-Control': 'private, no-store' } });
};
