import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const publication = (folder: string) => defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: `./src/content/${folder}` }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    date: z.coerce.date().optional(),
    link: z.httpUrl().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  'case-studies': publication('case-studies'),
  writing: publication('writing'),
  projects,
};
