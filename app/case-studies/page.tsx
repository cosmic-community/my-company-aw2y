import { getCaseStudies } from '@/lib/cosmic'
import CaseStudyCard from '@/components/CaseStudyCard'

export const metadata = {
  title: 'Case Studies — My Company',
  description: 'Explore our client success stories and results.',
}

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-extrabold text-gray-900">Case Studies</h1>
        <p className="mt-4 text-lg text-gray-600">
          See how we've helped our clients achieve remarkable results.
        </p>
      </div>

      {caseStudies.length === 0 ? (
        <p className="mt-12 text-gray-500">No case studies available at the moment.</p>
      ) : (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((cs) => (
            <CaseStudyCard key={cs.id} caseStudy={cs} />
          ))}
        </div>
      )}
    </div>
  )
}