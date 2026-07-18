// app/services/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getService } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    notFound()
  }

  const name = getMetafieldValue(service.metadata?.name) || service.title
  const icon = getMetafieldValue(service.metadata?.icon)
  const shortDescription = getMetafieldValue(service.metadata?.short_description)
  const overview = getMetafieldValue(service.metadata?.overview)
  const image = service.metadata?.featured_image

  return (
    <article>
      <div className="bg-gradient-to-br from-brand-700 to-brand-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Link href="/services" className="text-sm text-brand-100 hover:text-white">
            ← Back to Services
          </Link>
          {icon && <div className="text-5xl mt-6">{icon}</div>}
          <h1 className="mt-4 text-4xl font-extrabold">{name}</h1>
          {shortDescription && <p className="mt-4 text-lg text-brand-100">{shortDescription}</p>}
        </div>
      </div>

      {image && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
          <img
            src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={name}
            width={800}
            height={400}
            className="w-full rounded-2xl shadow-xl object-cover"
          />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {overview ? (
          <div
            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-brand-600"
            dangerouslySetInnerHTML={{ __html: overview }}
          />
        ) : (
          <p className="text-gray-500">No additional details available.</p>
        )}
      </div>
    </article>
  )
}