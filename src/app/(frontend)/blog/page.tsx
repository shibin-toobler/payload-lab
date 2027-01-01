import { getPayload } from 'payload'
import config from '@payload-config'

import { PostList } from '@/components/PostList'

export const revalidate = 60

export default async function BlogPage() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'posts',
    sort: ['-publishedAt', '-createdAt'],
    pagination: false, // every post, not just the first 10
  })

  return (
    <>
      <section className="band band-yellow">
        <div className="container">
          <h1>Blog</h1>
          <p className="lead">Short notes on what worked, what broke and why.</p>
        </div>
      </section>
      <section className="band">
        <div className="container">
          <PostList posts={docs} />
        </div>
      </section>
    </>
  )
}
