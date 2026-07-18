import { getTestimonials } from '@/lib/cosmic'
import TestimonialCard from '@/components/TestimonialCard'

export const metadata = {
  title: 'Testimonials — My Company',
  description: 'Read what our clients say about working with us.',
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-extrabold text-gray-900">Client Testimonials</h1>
        <p className="mt-4 text-lg text-gray-600">
          Hear directly from the clients we've had the privilege to serve.
        </p>
      </div>

      {testimonials.length === 0 ? (
        <p className="mt-12 text-gray-500">No testimonials available at the moment.</p>
      ) : (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      )}
    </div>
  )
}