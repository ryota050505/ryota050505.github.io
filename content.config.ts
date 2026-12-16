import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: 'blog/**/*.md',
      schema: z.object({
        imgsrc: z.string().optional(),
        position: z.number().optional(),
        category: z.string().optional(),
        tags: z.array(z.string()).optional(),
        version: z.number().optional(),
        fullscreen: z.boolean().optional(),
      }),
    }),
  },
})
