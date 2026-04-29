import { defineType, defineField } from 'sanity'

export const article = defineType({
  name: 'article',
  title: 'News Article',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'localizedString', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: (doc: any) => doc?.title?.en ?? '', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'excerpt', type: 'localizedText' }),
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: [
          { title: 'Business Development', value: 'business-development' },
          { title: 'Quality', value: 'quality' },
          { title: 'Industry', value: 'industry' },
          { title: 'Company', value: 'company' },
          { title: 'Exhibitions', value: 'exhibitions' },
        ],
      },
    }),
    defineField({ name: 'author', type: 'localizedString' }),
    defineField({ name: 'publishedAt', type: 'datetime' }),
    defineField({
      name: 'scheduledFor',
      title: '定时发布 · Scheduled For',
      description:
        '留空则立即可见;填未来时间则该时间之前在前台不显示。Leave empty to publish immediately. Set a future datetime to delay visibility on the public site.',
      type: 'datetime',
    }),
    defineField({ name: 'coverImage', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'body', type: 'localizedBlocks' }),
    defineField({
      name: 'seo',
      type: 'object',
      fields: [
        { name: 'title', type: 'localizedString' },
        { name: 'description', type: 'localizedText' },
      ],
    }),
    defineField({
      name: 'markets',
      title: '适用市场 · Markets',
      description:
        '不勾任何项 = 所有访客可见。勾选后,只对所列市场+全球访客显示。Leave empty for global visibility.',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: '全球 · Global (default)', value: 'global' },
          { title: '越南 · Vietnam', value: 'vietnam' },
          { title: '印度尼西亚 · Indonesia', value: 'indonesia' },
        ],
      },
      initialValue: ['global'],
    }),
    defineField({ name: 'legacyPath', type: 'string' }),
  ],
  orderings: [
    {
      title: 'Published (newest first)',
      name: 'publishedDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: { en: 'title.en', zh: 'title.zh', subtitle: 'category', media: 'coverImage' },
    prepare: ({ en, zh, subtitle, media }) => ({ title: en || zh, subtitle, media }),
  },
})
