import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const localeSchema = z.enum(["es", "en"]);

const retailerSchema = z.object({
  name: z.string(),
  url: z.url(),
});

const books = defineCollection({
  loader: glob({
    base: "./src/content/books",
    pattern: "**/*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    locale: localeSchema,
    routeSlug: z.string(),
    title: z.string(),
    excerptTitle: z.string().optional(),
    series: z.string(),
    bookNumber: z.number().int().positive(),
    subtitle: z.string().optional(),
    status: z.enum(["published", "forthcoming"]),
    workingTitle: z.boolean().default(false),
    cover: z.string().optional(),
    coverSmall: z.string().optional(),
    blurb: z.string(),
    excerptLabel: z.string().optional(),
    excerpt: z.string().optional(),
    formats: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]),
    publisher: z.string().optional(),
    publisherLocation: z.string().optional(),
    retailers: z.array(retailerSchema).default([]),
    spanishEdition: z
      .object({
        available: z.boolean(),
        note: z.string(),
      })
      .optional(),
    featured: z.boolean().default(false),
    order: z.number().int().default(0),
  }),
});

const characters = defineCollection({
  loader: glob({
    base: "./src/content/characters",
    pattern: "**/*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    locale: localeSchema,
    routeSlug: z.string(),
    name: z.string(),
    shortName: z.string().optional(),
    race: z.string(),
    artwork: z.string(),
    order: z.number().int(),
  }),
});

export const collections = { books, characters };
