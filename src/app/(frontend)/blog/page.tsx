import { getPayload } from 'payload'
import config from '@payload-config'

import { notDraft } from '@/access/published'
import { PostList } from '@/components/PostList'

const intro = 'Short notes on what worked, what broke and why.'

export const metadata = {
  title: 'Blog',
  description: intro,
}

export const revalidate = 60

export default async function BlogPage() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'posts',
    where: notDraft,
    sort: ['-publishedAt', '-createdAt'],
    pagination: false, // every post, not just the first 10
  })

  return (
    <>
      <section className="band band-yellow">
        <div className="container">
          <h1>Blog</h1>
          <p className="lead">{intro}</p>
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
