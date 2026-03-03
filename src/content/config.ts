import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default('Surnex Team'),
    readTime: z.string().default('6 min read'),
    tags: z.array(z.string()).default([])
  })
});

export const collections = { blog };
