import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const page = docs[0]
  if (!page) notFound()

  return (
    <main>
      {page.layout?.map((block) => {
        switch (block.blockType) {
          case 'hero':
            return (
              <section key={block.id}>
                <h1>{block.heading}</h1>
                <p>{block.subheading}</p>
              </section>
            )
          case 'faq':
            return (
              <section key={block.id}>
                {block.items?.map((item) => (
                  <details key={item.id}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </section>
            )
          case 'cta':
            return (
              <a key={block.id} href={block.link}>
                {block.text}
              </a>
            )
          default:
            return null
        }
      })}
    </main>
  )
}
