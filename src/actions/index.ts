import { defineAction } from "astro:actions";
import { z } from "astro/zod";

export const server = {
  countText: defineAction({
    accept: "form",
    input: z.object({ text: z.string().trim().min(1).max(80) }),
    handler: ({ text }) => ({ text, codePoints: Array.from(text).length }),
  }),
};
