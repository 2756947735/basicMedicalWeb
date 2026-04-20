import { defineType, defineField } from 'sanity'

export const certification = defineType({
  name: 'certification',
  title: 'Certification / Standard',
  type: 'document',
  fields: [
    defineField({
      name: 'code',
      type: 'string',
      description: 'e.g. ASTM D6319 (not translated)',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'name', type: 'localizedString' }),
    defineField({ name: 'description', type: 'localizedText' }),
    defineField({
      name: 'category',
      type: 'string',
      options: { list: ['ASTM', 'EN', 'EN ISO', 'FDA', 'CE', 'EU', 'Other'] },
    }),
    defineField({ name: 'pdfUrl', type: 'url' }),
  ],
  preview: {
    select: { title: 'code', en: 'name.en', zh: 'name.zh' },
    prepare: ({ title, en, zh }) => ({ title, subtitle: en || zh }),
  },
})
