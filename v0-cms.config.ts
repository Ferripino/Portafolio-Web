import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Proyectos',
      titleField: 'title',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        technologies: z.array(z.string()).default([]),
        highlights: z.array(z.string()).default([]),
        href: fields.url().optional(),
        image: fields.image(),
        featured: z.boolean().default(false),
        order: z.number().int().nonnegative(),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
