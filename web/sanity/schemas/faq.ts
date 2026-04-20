import { defineType, defineField } from 'sanity'

export const faq = defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    defineField({ name: 'question', type: 'localizedString', validation: (r) => r.required() }),
    defineField({ name: 'answer', type: 'localizedText' }),
    defineField({
      name: 'group',
      type: 'string',
      options: {
        list: [
          { title: 'Product', value: 'product' },
          { title: 'Shipping', value: 'shipping' },
          { title: 'OEM', value: 'oem' },
          { title: 'General', value: 'general' },
        ],
      },
      initialValue: 'general',
    }),
    defineField({ name: 'displayOrder', type: 'number', initialValue: 0 }),
  ],
  preview: {
    select: { en: 'question.en', zh: 'question.zh', subtitle: 'group' },
    prepare: ({ en, zh, subtitle }) => ({ title: en || zh, subtitle }),
  },
})
