import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const collections = {
  guides: defineCollection({
    loader: glob({ base: "./src/content/guides", pattern: "**/*.{md,mdx}" }),
    schema: z.object({ format: z.enum(["Markdown", "MDX"]) }),
  }),
};
