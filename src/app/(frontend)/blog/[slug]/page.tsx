import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { PostDate } from '@/components/PostList'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const post = docs[0]
  if (!post) notFound()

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
          {post.content && <RichText className="prose" data={post.content} />}
          <Link href="/blog" className="text-link">
            Back to all posts
          </Link>
        </div>
      </div>
    </article>
  )
}
