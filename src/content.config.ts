import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Planning tiers — one markdown file per tier (Tracy edits in Tina).
const tiers = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/content/tiers" }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    priceLabel: z.string(),
    tagline: z.string(),
    bestFor: z.string(),
    includes: z.array(z.string()).default([]),
  }),
});

// Testimonials — one file per review.
const testimonials = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/content/testimonials" }),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    detail: z.string().optional(),
    order: z.number().default(0),
  }),
});

// Resources / lead magnets — one file per guide.
const resources = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/content/resources" }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(0),
    summary: z.string(),
    fileLabel: z.string().default("Free PDF"),
    downloadLink: z.string().optional(),
  }),
});

export const collections = { tiers, testimonials, resources };
