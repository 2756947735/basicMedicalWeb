import { defineType, defineField } from 'sanity'

export const leadership = defineType({
  name: 'leadership',
  title: 'Leadership',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      description: 'Proper name — not localized',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'title', type: 'localizedString' }),
    defineField({ name: 'bio', type: 'localizedText' }),
    defineField({ name: 'headshot', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'education',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'degree', type: 'localizedString' },
            { name: 'institution', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'pastRoles',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      description: 'Company names — not translated',
    }),
    defineField({ name: 'displayOrder', type: 'number', initialValue: 0 }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'title.en', media: 'headshot' },
  },
})
