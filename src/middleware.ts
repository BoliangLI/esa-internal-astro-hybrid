import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  if (context.url.pathname.replace(/\/$/, "") !== "/framework") return next();
  context.locals.demoRequestId = crypto.randomUUID();
  const response = await next();
  response.headers.set("X-Astro-Demo-Request", context.locals.demoRequestId);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
});
