import type { CollectionConfig } from 'payload'

import { loggedIn, publishedOrLoggedIn } from '../access/published'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidateSite'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: { useAsTitle: 'title' },
  access: { read: publishedOrLoggedIn, readVersions: loggedIn },
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      // The slug becomes the page address, so spaces would break the link.
      validate: (value: unknown) =>
        (typeof value === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) ||
        'Use only small letters, numbers and single hyphens, like my-first-post',
    },
    { name: 'summary', type: 'textarea' },
    {
      name: 'publishedAt',
      type: 'date',
      hooks: {
        // Not `defaultValue`: Payload also applies that when reading, so older
        // posts without a date would always show today's date.
        beforeChange: [
          async ({ data, originalDoc, req, value }) => {
            if (value) return value // already set, or chosen in the admin

            // Older live posts have no date and show `createdAt`. Keep that date
            // when they are edited, instead of changing it to today.
            if (originalDoc?.id) {
              const live = await req.payload.findByID({
                collection: 'posts',
                id: originalDoc.id,
                depth: 0,
                disableErrors: true,
                req,
              })
              if (live?._status === 'published') return live.createdAt
            }

            return data?._status === 'published' ? new Date().toISOString() : value
          },
        ],
      },
    },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText' },
  ],
}
