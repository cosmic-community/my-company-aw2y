import { getTeamMembers } from '@/lib/cosmic'
import TeamCard from '@/components/TeamCard'

export const metadata = {
  title: 'Our Team — My Company',
  description: 'Meet the talented people behind My Company.',
}

export default async function TeamPage() {
  const team = await getTeamMembers()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-extrabold text-gray-900">Meet Our Team</h1>
        <p className="mt-4 text-lg text-gray-600">
          A dedicated group of experts committed to delivering exceptional results.
        </p>
      </div>

      {team.length === 0 ? (
        <p className="mt-12 text-gray-500">No team members available at the moment.</p>
      ) : (
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </div>
  )
}