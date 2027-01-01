import type { Block, CollectionConfig } from 'payload'

const Hero: Block = {
  slug: 'hero',
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'subheading', type: 'textarea' },
  ],
}

const Faq: Block = {
  slug: 'faq',
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
  ],
}

const Cta: Block = {
  slug: 'cta',
  fields: [
    { name: 'text', type: 'text', required: true },
    { name: 'link', type: 'text', required: true },
  ],
}

const RichText: Block = {
  slug: 'richText',
  fields: [{ name: 'content', type: 'richText', required: true }],
}

const LatestPosts: Block = {
  slug: 'latestPosts',
  fields: [{ name: 'heading', type: 'text' }],
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title' },
  access: { read: () => true },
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
    { name: 'layout', type: 'blocks', blocks: [Hero, Faq, Cta, RichText, LatestPosts] },
  ],
}
