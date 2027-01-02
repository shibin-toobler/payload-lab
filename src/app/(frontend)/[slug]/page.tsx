import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { cache } from 'react'

import { notDraft } from '@/access/published'
import { RenderBlocks } from '@/components/RenderBlocks'

type Props = { params: Promise<{ slug: string }> }

// `cache` lets the title and the page share one database read.
const getPage = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'pages',
    where: { and: [{ slug: { equals: slug } }, notDraft] },
    limit: 1,
  })

  return docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug)
  if (!page) return {}

  return { title: page.title }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const page = await getPage(slug)
  if (!page) notFound()

  return <RenderBlocks blocks={page.layout} />
}
