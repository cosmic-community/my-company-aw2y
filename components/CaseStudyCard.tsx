import Link from 'next/link'
import type { CaseStudy } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface CaseStudyCardProps {
  caseStudy: CaseStudy
}

export default function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  const title = getMetafieldValue(caseStudy.metadata?.title) || caseStudy.title
  const clientName = getMetafieldValue(caseStudy.metadata?.client_name)
  const summary = getMetafieldValue(caseStudy.metadata?.summary)
  const image = caseStudy.metadata?.featured_image

  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="group block rounded-2xl border border-gray-100 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      {image && (
        <div className="h-52 overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=520&fit=crop&auto=format,compress`}
            alt={title}
            width={400}
            height={260}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-6">
        {clientName && (
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-brand-600 mb-2">
            {clientName}
          </span>
        )}
        <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
          {title}
        </h3>
        {summary && <p className="mt-2 text-sm text-gray-600 line-clamp-3">{summary}</p>}
        <span className="mt-4 inline-flex items-center text-sm font-semibold text-brand-600">
          Read case study
          <svg className="ml-1 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </span>
      </div>
    </Link>
  )
}