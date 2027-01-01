import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'

export const revalidate = 60

export default async function BlogPage() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'posts' })

  return (
    <main>
      <h1>Blog</h1>
      <ul>
        {docs.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
