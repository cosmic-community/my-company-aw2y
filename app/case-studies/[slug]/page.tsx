// app/case-studies/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCaseStudy } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Service } from '@/types'

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const caseStudy = await getCaseStudy(slug)

  if (!caseStudy) {
    notFound()
  }

  const title = getMetafieldValue(caseStudy.metadata?.title) || caseStudy.title
  const clientName = getMetafieldValue(caseStudy.metadata?.client_name)
  const summary = getMetafieldValue(caseStudy.metadata?.summary)
  const content = getMetafieldValue(caseStudy.metadata?.content)
  const results = getMetafieldValue(caseStudy.metadata?.results)
  const image = caseStudy.metadata?.featured_image
  const relatedServices = (caseStudy.metadata?.related_services || []) as Service[]

  return (
    <article>
      <div className="bg-gradient-to-br from-brand-700 to-brand-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Link href="/case-studies" className="text-sm text-brand-100 hover:text-white">
            ← Back to Case Studies
          </Link>
          {clientName && (
            <span className="block mt-6 text-sm font-semibold uppercase tracking-wider text-brand-200">
              {clientName}
            </span>
          )}
          <h1 className="mt-2 text-4xl font-extrabold">{title}</h1>
          {summary && <p className="mt-4 text-lg text-brand-100">{summary}</p>}
        </div>
      </div>

      {image && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
          <img
            src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={title}
            width={800}
            height={400}
            className="w-full rounded-2xl shadow-xl object-cover"
          />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {content && (
          <div
            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-brand-600"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}

        {results && (
          <div className="mt-12 rounded-2xl bg-brand-50 border border-brand-100 p-8">
            <h2 className="text-2xl font-bold text-gray-900">Results</h2>
            <div
              className="mt-4 prose prose-lg max-w-none prose-headings:text-gray-900"
              dangerouslySetInnerHTML={{ __html: results }}
            />
          </div>
        )}

        {relatedServices.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Services</h2>
            <div className="flex flex-wrap gap-3">
              {relatedServices.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center rounded-full bg-white border border-gray-200 px-5 py-2 text-sm font-medium text-gray-700 hover:border-brand-400 hover:text-brand-600 transition-colors"
                >
                  {getMetafieldValue(service.metadata?.name) || service.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}