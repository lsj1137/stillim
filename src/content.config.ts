import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    en: z.string(),
    summary: z.string(),
    problem: z.string().optional(),
    facts: z.array(z.string()).default([]),
    kind: z.enum(['service', 'tool', 'lab']),
    status: z.enum(['live', 'building', 'local', 'private', 'archived']),
    url: z.string().url().optional(),
    repo: z.string().url().optional(),
    video: z.string().url().optional(),
    featured: z.boolean().default(false),
    cover: z.string().optional(),
    shot: z.enum(['desktop', 'mobile', 'icon']).default('desktop'),
    started: z.coerce.date(),
    updated: z.coerce.date(),
    stack: z.array(z.string()).default([]),
    tone: z.string(),
    order: z.number().default(99),
  }),
});

const log = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/log' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    work: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, log };
