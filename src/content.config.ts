import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Notes collection — ブログ記事・論文紹介
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // 論文紹介用フィールド（任意）
    paper: z.object({
      title: z.string(),
      authors: z.string(),
      year: z.number(),
      journal: z.string().optional(),
      doi: z.string().optional(),
      url: z.string().optional(),
    }).optional(),
    mapEmbed: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Projects collection
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    mapEmbed: z.string().optional(),
    githubUrl: z.string().optional(),
    stacUrl: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes, projects };
