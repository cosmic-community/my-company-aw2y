import { getServices } from '@/lib/cosmic'
import ServiceCard from '@/components/ServiceCard'

export const metadata = {
  title: 'Services — My Company',
  description: 'Explore the professional services we offer.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-extrabold text-gray-900">Our Services</h1>
        <p className="mt-4 text-lg text-gray-600">
          Comprehensive solutions designed to help your business grow and succeed.
        </p>
      </div>

      {services.length === 0 ? (
        <p className="mt-12 text-gray-500">No services available at the moment.</p>
      ) : (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  )
}