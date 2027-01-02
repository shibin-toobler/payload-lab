import { RichText } from '@payloadcms/richtext-lexical/react'
import config from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import { notDraft } from '@/access/published'
import type { Page } from '@/payload-types'
import { PostList } from './PostList'

// Draws a page's blocks in order. Each `case` must match a block `slug` in Pages.ts.
export function RenderBlocks({ blocks }: { blocks: Page['layout'] }) {
  return blocks?.map((block) => {
    switch (block.blockType) {
      case 'hero':
        return (
          <section key={block.id} className="band band-yellow hero">
            <div className="container">
              <h1>{block.heading}</h1>
              {block.subheading && <p className="lead">{block.subheading}</p>}
            </div>
          </section>
        )
      case 'richText':
        return (
          <section key={block.id} className="band">
            <div className="container">
              <RichText className="prose" data={block.content} />
            </div>
          </section>
        )
      case 'faq':
        return (
          <section key={block.id} className="band band-blue">
            <div className="container">
              {block.heading && <h2>{block.heading}</h2>}
              <div className="faq-list">
                {block.items?.map((item) => (
                  <details key={item.id}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )
      case 'latestPosts':
        return <LatestPosts key={block.id} heading={block.heading} />
      case 'cta':
        return (
          <section key={block.id} className="band band-navy">
            <div className="container">
              <Link href={block.link} className="cta-link">
                {block.text}
              </Link>
            </div>
          </section>
        )
      default:
        return null
    }
  })
}

async function LatestPosts({ heading }: { heading?: string | null }) {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'posts',
    where: notDraft,
    sort: ['-publishedAt', '-createdAt'],
    limit: 3,
  })

  return (
    <section className="band">
      <div className="container">
        {heading && <h2>{heading}</h2>}
        <PostList posts={docs} />
        <Link href="/blog" className="text-link">
          See all posts
        </Link>
      </div>
    </section>
  )
}
