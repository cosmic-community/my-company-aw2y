import type { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const clientName = getMetafieldValue(testimonial.metadata?.client_name)
  const clientRole = getMetafieldValue(testimonial.metadata?.client_role)
  const clientCompany = getMetafieldValue(testimonial.metadata?.client_company)
  const photo = testimonial.metadata?.photo
  const ratingRaw = testimonial.metadata?.rating
  const rating = typeof ratingRaw === 'number' ? ratingRaw : parseInt(getMetafieldValue(ratingRaw) || '0', 10)

  const stars = Array.from({ length: 5 }, (_, i) => i < rating)

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      {rating > 0 && (
        <div className="flex gap-1 mb-4">
          {stars.map((filled, i) => (
            <svg
              key={i}
              className={`w-5 h-5 ${filled ? 'text-yellow-400' : 'text-gray-200'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.17c.969 0 1.371 1.24.588 1.81l-3.373 2.45a1 1 0 00-.363 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118l-3.372-2.45a1 1 0 00-1.176 0l-3.372 2.45c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.363-1.118L2.98 9.393c-.783-.57-.38-1.81.588-1.81h4.17a1 1 0 00.95-.69l1.286-3.966z" />
            </svg>
          ))}
        </div>
      )}

      {quote && (
        <blockquote className="text-gray-700 italic flex-grow">&ldquo;{quote}&rdquo;</blockquote>
      )}

      <div className="mt-6 flex items-center gap-3">
        {photo && (
          <img
            src={`${photo.imgix_url}?w=112&h=112&fit=crop&auto=format,compress`}
            alt={clientName}
            width={56}
            height={56}
            className="w-14 h-14 rounded-full object-cover"
          />
        )}
        <div>
          {clientName && <p className="font-semibold text-gray-900">{clientName}</p>}
          {(clientRole || clientCompany) && (
            <p className="text-sm text-gray-500">
              {clientRole}
              {clientRole && clientCompany ? ', ' : ''}
              {clientCompany}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}