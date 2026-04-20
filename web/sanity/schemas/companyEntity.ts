import { defineType, defineField } from 'sanity'

export const companyEntity = defineType({
  name: 'companyEntity',
  title: 'Company Entity',
  type: 'document',
  fields: [
    defineField({
      name: 'region',
      type: 'string',
      description: 'e.g. SINGAPORE (uppercase region label, not translated)',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'name',
      type: 'string',
      description: 'Legal entity name (not translated)',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'address', type: 'localizedText' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'phone', type: 'string' }),
    defineField({ name: 'displayOrder', type: 'number', initialValue: 0 }),
  ],
  preview: { select: { title: 'region', subtitle: 'name' } },
})
