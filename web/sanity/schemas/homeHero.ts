import { defineType, defineField } from 'sanity'

export const homeHero = defineType({
  name: 'homeHero',
  title: 'Homepage Hero Slide',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'subtitle', type: 'string' }),
    defineField({ name: 'image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'ctaText', type: 'string', initialValue: 'View Glove Products' }),
    defineField({ name: 'ctaLink', type: 'string', initialValue: '/products/basic-glove' }),
    defineField({ name: 'displayOrder', type: 'number', initialValue: 0 }),
    defineField({ name: 'active', type: 'boolean', initialValue: true }),
  ],
  preview: { select: { title: 'title', subtitle: 'subtitle', media: 'image' } },
})
