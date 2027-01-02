import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { cache } from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { notDraft } from '@/access/published'
import { PostDate } from '@/components/PostList'
import type { Post } from '@/payload-types'

type Props = { params: Promise<{ slug: string }> }

// `cache` lets the title and the page share one database read.
const getPost = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'posts',
    where: { and: [{ slug: { equals: slug } }, notDraft] },
    limit: 1,
  })

  return docs[0]
})

// Payload returns only an id if the image was deleted.
const getCover = (post: Post) => (typeof post.cover === 'object' ? post.cover : null)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}

  const cover = getCover(post)

  return {
    title: post.title,
    // Without a summary, the description from layout.tsx is used.
    ...(post.summary && { description: post.summary }),
    // Shown when the link is shared, for example on WhatsApp or LinkedIn.
    openGraph: {
      type: 'article',
      siteName: 'Payload Lab',
      title: post.title,
      ...(cover?.url && {
        images: [
          {
            url: cover.url,
            alt: cover.alt,
            width: cover.width ?? undefined,
            height: cover.height ?? undefined,
          },
        ],
      }),
    },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const cover = getCover(post)

  return (
    <article>
      <header className="band band-yellow">
        <div className="container">
          <h1>{post.title}</h1>
          <p className="banner-date">
            <PostDate post={post} />
          </p>
        </div>
      </header>
      <div className="band">
        <div className="container">
          {cover?.url && cover.width && cover.height && (
            <Image
              className="post-cover"
              src={cover.url}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              sizes="(max-width: 768px) 100vw, 720px"
              preload
            />
          )}
          {post.content && <RichText className="prose" data={post.content} />}
          <Link href="/blog" className="text-link">
            Back to all posts
          </Link>
        </div>
      </div>
    </article>
  )
}
