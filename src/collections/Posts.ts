import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: { useAsTitle: 'title' },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'summary', type: 'textarea' },
    {
      name: 'publishedAt',
      type: 'date',
      hooks: {
        // Not `defaultValue`: Payload also applies that when reading, so older
        // posts without a date would always show today's date.
        beforeChange: [
          ({ operation, value }) =>
            operation === 'create' ? (value ?? new Date().toISOString()) : value,
        ],
      },
    },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText' },
  ],
}
