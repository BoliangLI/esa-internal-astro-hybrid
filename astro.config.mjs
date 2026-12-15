import { defineConfig } from "astro/config";
import esa from "@alicloud-esa/astro";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import svelte from "@astrojs/svelte";
import vue from "@astrojs/vue";

export default defineConfig({
  output: "static",
  session: { cookie: { path: "/session" } },
  integrations: [mdx(), react(), svelte(), vue()],
  adapter: esa({
    isr: {
      routes: {
        "/isr-route": {
          expiration: 10,
          swr: 60,
          tags: ["isr-route-demo"],
        },
        "/revalidate/beta": {
          expiration: 60,
          swr: 120,
          tags: ["rev-shared", "rev-group-b", "rev-item-beta"],
        },
      },
    },
    headers: [
      {
        source: "/api/(.*)",
        headers: {
          "x-esa-template": "astro-hybrid",
        },
      },
    ],
  }),
  image: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "zos.alipayobjects.com",
      },
    ],
  },
  vite: {
    // Keep send's CommonJS dependencies in the standalone FC server bundle.
    ssr: { noExternal: ["debug", "ms"] },
    plugins: [tailwindcss()],
  },
});
