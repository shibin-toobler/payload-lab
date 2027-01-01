import Link from 'next/link'
import React from 'react'

import type { Post } from '@/payload-types'

// A fixed time zone, so the date is the same on every server.
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Kolkata',
})

// Posts made before `publishedAt` existed use the day they were created.
export function PostDate({ post }: { post: Post }) {
  const date = post.publishedAt ?? post.createdAt
  return <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
}

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.id} className="post-row">
          <PostDate post={post} />
          <div>
            <h3>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h3>
            {post.summary && <p>{post.summary}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}
