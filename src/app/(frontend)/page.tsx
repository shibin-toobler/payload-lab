import config from '@payload-config'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import React from 'react'

import { notDraft } from '@/access/published'
import { RenderBlocks } from '@/components/RenderBlocks'

export const revalidate = 60

export default async function HomePage() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'pages',
    where: { and: [{ slug: { equals: 'home' } }, notDraft] },
    limit: 1,
  })

  const page = docs[0]
  if (!page) notFound()

  return <RenderBlocks blocks={page.layout} />
}
