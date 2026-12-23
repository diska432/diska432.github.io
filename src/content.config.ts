import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    rev: z.string(),
    order: z.number(),
    role: z.string(),
    company: z.string(),
    companyUrl: z.string().url(),
    color: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
    wordmark: z.literal("google").optional(),
    badge: z.string().optional(),
    location: z.string(),
    dates: z.string(),
    highlights: z.array(z.string()).min(2).max(3),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      summary: z.string(),
      stack: z.array(z.string()).min(1),
      url: z.string().url(),
      cover: image(),
      coverAlt: z.string(),
      treatment: z.enum(['photo', 'plate']),
    }),
});

export const collections = { experience, projects };
