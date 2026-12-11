import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const docs = defineCollection({
  loader: glob({
    base: "./src/content/docs",
    pattern: ["**/*.md", "!**/README.md"],
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    sidebar_position: z.number().default(999),
  }),
});

export const collections = { docs };
