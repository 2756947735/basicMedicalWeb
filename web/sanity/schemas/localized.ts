import { defineType, defineField } from 'sanity'

/**
 * Shared locale object types.
 * Every text field that editors translate uses one of these.
 *
 * To add a new language: add a defineField for it on each type below
 * AND add it to lib/i18n/routing.ts. The loader's `pick()` helper
 * automatically falls back to English if a translation is missing,
 * so existing content stays working while editors backfill the new
 * language in Sanity Studio.
 */

export const localizedString = defineType({
  name: 'localizedString',
  title: 'Localized String',
  type: 'object',
  fields: [
    defineField({ name: 'en', title: 'English', type: 'string' }),
    defineField({ name: 'zh', title: '中文', type: 'string' }),
    defineField({ name: 'vi', title: 'Tiếng Việt', type: 'string' }),
  ],
  preview: {
    select: { en: 'en', zh: 'zh', vi: 'vi' },
    prepare: ({ en, zh, vi }) => ({
      title: en || zh || vi || '(empty)',
      subtitle: [zh, vi].filter(Boolean).join(' · ') || undefined,
    }),
  },
})

export const localizedText = defineType({
  name: 'localizedText',
  title: 'Localized Long Text',
  type: 'object',
  fields: [
    defineField({ name: 'en', title: 'English', type: 'text', rows: 4 }),
    defineField({ name: 'zh', title: '中文', type: 'text', rows: 4 }),
    defineField({ name: 'vi', title: 'Tiếng Việt', type: 'text', rows: 4 }),
  ],
  preview: {
    select: { en: 'en', zh: 'zh', vi: 'vi' },
    prepare: ({ en, zh, vi }) => ({ title: (en || zh || vi || '(empty)').slice(0, 80) }),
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
    defineField({
      name: 'vi',
      title: 'Tiếng Việt',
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
    defineField({
      name: 'vi',
      title: 'Tiếng Việt',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image' }],
    }),
  ],
})
