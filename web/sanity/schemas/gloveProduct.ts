import { defineType, defineField } from 'sanity'

export const gloveProduct = defineType({
  name: 'gloveProduct',
  title: 'Glove Product',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'localizedString', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: (doc: any) => doc?.title?.en ?? '', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: [
          { title: 'Medical', value: 'medical' },
          { title: 'Non-medical', value: 'non-medical' },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'shortDescription', type: 'localizedText' }),
    defineField({ name: 'description', type: 'localizedText' }),
    defineField({ name: 'keyFeatures', type: 'localizedStringArray' }),
    defineField({
      name: 'certifications',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'certification' }] }],
    }),
    defineField({
      name: 'images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'specs',
      type: 'object',
      fields: [
        { name: 'material', type: 'string' },
        { name: 'thickness', type: 'string' },
        { name: 'weight', type: 'string' },
        { name: 'packaging', type: 'string' },
        { name: 'shelfLife', type: 'string' },
        { name: 'sizes', type: 'array', of: [{ type: 'string' }] },
      ],
    }),
    defineField({
      name: 'ctaType',
      type: 'string',
      options: {
        list: [
          { title: 'Request Quote', value: 'request-quote' },
          { title: 'Contact', value: 'contact' },
        ],
      },
      initialValue: 'request-quote',
    }),
    defineField({ name: 'featured', type: 'boolean', initialValue: false }),
    defineField({ name: 'displayOrder', type: 'number', initialValue: 0 }),
    defineField({ name: 'legacyPath', type: 'string' }),
  ],
  preview: {
    select: { en: 'title.en', zh: 'title.zh', subtitle: 'category', media: 'images.0' },
    prepare: ({ en, zh, subtitle, media }) => ({
      title: en || zh || '(untitled)',
      subtitle,
      media,
    }),
  },
})
