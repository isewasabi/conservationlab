import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const noteSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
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
});

const projectSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  thumbnail: z.string().optional(), // /thumbnails/xxx.png
  mapEmbed: z.string().optional(),
  githubUrl: z.string().optional(),
  stacUrl: z.string().optional(),
  draft: z.boolean().default(false),
});

// 日本語コンテンツ（デフォルト）
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ja/notes' }),
  schema: noteSchema,
});

const notesEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/en/notes' }),
  schema: noteSchema,
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ja/projects' }),
  schema: projectSchema,
});

const projectsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/en/projects' }),
  schema: projectSchema,
});

export const collections = { notes, 'notes-en': notesEn, projects, 'projects-en': projectsEn };
