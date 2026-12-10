import { z } from 'zod'
import { defineCollection, defineConfig } from 'v0-cms/config'

export default defineConfig({
  collections: {
    'menu-categories': defineCollection({
      label: 'Menu categories',
      schema: z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        order: z.number().int().nonnegative(),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
