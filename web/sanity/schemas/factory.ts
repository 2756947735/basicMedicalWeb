import { defineType, defineField } from 'sanity'

export const factory = defineType({
  name: 'factory',
  title: 'Factory',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'localizedString', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: (doc: any) => doc?.name?.en ?? '' },
    }),
    defineField({ name: 'country', type: 'localizedString' }),
    defineField({ name: 'city', type: 'localizedString' }),
    defineField({ name: 'address', type: 'localizedText' }),
    defineField({ name: 'sizeM2', type: 'number', title: 'Size (m²)' }),
    defineField({ name: 'description', type: 'localizedText' }),
    defineField({
      name: 'images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({ name: 'departments', type: 'localizedStringArray' }),
    defineField({
      name: 'coordinates',
      type: 'object',
      fields: [
        { name: 'lat', type: 'number' },
        { name: 'lng', type: 'number' },
      ],
    }),
    defineField({ name: 'contactEmail', type: 'string' }),
    defineField({ name: 'displayOrder', type: 'number', initialValue: 0 }),
  ],
  preview: {
    select: { en: 'name.en', zh: 'name.zh', country: 'country.en', media: 'images.0' },
    prepare: ({ en, zh, country, media }) => ({
      title: en || zh,
      subtitle: country,
      media,
    }),
  },
})
