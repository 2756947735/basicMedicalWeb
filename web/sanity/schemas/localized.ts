import { defineType, defineField } from 'sanity'

/**
 * Shared locale object types.
 * Every text field that editors translate uses one of these.
 * To add a new language, add one field here — ALL content fields pick it up.
 */

export const localizedString = defineType({
  name: 'localizedString',
  title: 'Localized String',
  type: 'object',
  fields: [
    defineField({ name: 'en', title: 'English', type: 'string' }),
    defineField({ name: 'zh', title: '中文', type: 'string' }),
  ],
  preview: {
    select: { en: 'en', zh: 'zh' },
    prepare: ({ en, zh }) => ({ title: en || zh || '(empty)', subtitle: zh && en ? zh : undefined }),
  },
})

export const localizedText = defineType({
  name: 'localizedText',
  title: 'Localized Long Text',
  type: 'object',
  fields: [
    defineField({ name: 'en', title: 'English', type: 'text', rows: 4 }),
    defineField({ name: 'zh', title: '中文', type: 'text', rows: 4 }),
  ],
  preview: {
    select: { en: 'en', zh: 'zh' },
    prepare: ({ en, zh }) => ({ title: (en || zh || '(empty)').slice(0, 80) }),
  },
})

export const localizedStringArray = defineType({
  name: 'localizedStringArray',
  title: 'Localized String List',
  type: 'object',
  fields: [
    defineField({
      name: 'en',
      title: 'English',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'zh',
      title: '中文',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
  ],
})

export const localizedBlocks = defineType({
  name: 'localizedBlocks',
  title: 'Localized Rich Text',
  type: 'object',
  fields: [
    defineField({
      name: 'en',
      title: 'English',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image' }],
    }),
    defineField({
      name: 'zh',
      title: '中文',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image' }],
    }),
  ],
})
