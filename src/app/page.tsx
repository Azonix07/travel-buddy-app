import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import TripCard from '@/components/TripCard'
import NavBar from '@/components/NavBar'
import Link from 'next/link'

export default async function HomePage() {
  const session = await getServerSession(authOptions)
  if (!session) {
    redirect('/login')
  }

  const trips = await prisma.trip.findMany({
    include: { user: true, tripUsers: true }
  })

  const totalUsers = await prisma.user.count()
  const totalTrips = trips.length
  const activeDestinations = await prisma.user.groupBy({
    by: ['travelDestination'],
    _count: true
  })

  const categories = [
    { name: 'Beach Adventures', icon: 'M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z', color: 'bg-cyan-50 text-cyan-600', destinations: ['Kovalam', 'Varkala', 'Alleppey'] },
    { name: 'Mountain Treks', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', color: 'bg-emerald-50 text-emerald-600', destinations: ['Munnar', 'Wayanad', 'Idukki'] },
    { name: 'Cultural Tours', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4', color: 'bg-violet-50 text-violet-600', destinations: ['Fort Kochi', 'Thrissur'] },
    { name: 'Wildlife Safari', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z', color: 'bg-amber-50 text-amber-600', destinations: ['Periyar', 'Wayanad'] },
    { name: 'Backwater Cruise', icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z', color: 'bg-sky-50 text-sky-600', destinations: ['Kumarakom', 'Alleppey'] },
    { name: 'Hill Stations', icon: 'M5 3l3.057 7.81L3 18h18l-5.057-7.19L21 3H5zm3.057 7.81L12 3.426l3.943 7.384L12 18.574 8.057 10.81z', color: 'bg-teal-50 text-teal-600', destinations: ['Munnar', 'Hill Stations'] },
  ]

  return (
    <div className="min-h-screen bg-surface">
      <NavBar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-white border-b border-stone-100">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-50 rounded-full -translate-y-1/2 translate-x-1/3 opacity-60" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent-50 rounded-full translate-y-1/2 -translate-x-1/3 opacity-60" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <span className="badge badge-primary mb-6">Kerala&apos;s Travel Community</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
              Find your next<br />
              <span className="text-primary-600">travel companion</span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed mb-10 max-w-xl">
              Connect with fellow travelers heading to the same destinations. Plan together, explore together, and make every trip unforgettable.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/partners" className="btn btn-primary btn-lg">
                Find partners
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link href="/map" className="btn btn-secondary btn-lg">
                Explore map
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { value: totalUsers, label: 'Active travelers', accent: 'text-primary-600' },
              { value: totalTrips, label: 'Trips planned', accent: 'text-violet-600' },
              { value: activeDestinations.length, label: 'Destinations', accent: 'text-amber-600' },
            ].map((stat, i) => (
              <div key={i} className="card p-6 text-center">
                <div className={`text-4xl font-bold ${stat.accent} mb-1`}>{stat.value}+</div>
                <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 bg-white border-y border-stone-100">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Explore by category</h2>
            <p className="text-slate-500">Find your perfect adventure style</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category, idx) => (
              <div key={idx} className="card card-interactive p-5 cursor-pointer">
                <div className={`w-10 h-10 rounded-lg ${category.color} flex items-center justify-center mb-3`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={category.icon} />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-1">{category.name}</h3>
                <p className="text-sm text-slate-400">{category.destinations.join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Trips */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Featured trips</h2>
              <p className="text-slate-500">Join popular adventures happening now</p>
            </div>
          </div>

          {trips.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          ) : (
            <div className="card p-16 text-center">
              <div className="w-16 h-16 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-stone-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-1">No trips yet</h3>
              <p className="text-slate-500 text-sm mb-6">Be the first to create a travel experience</p>
              <button className="btn btn-primary">Create a trip</button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="card p-10 md:p-14 text-center bg-primary-600 border-primary-600">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Ready to start your journey?</h2>
            <p className="text-primary-100 mb-8 text-lg">Join travelers exploring Kerala together</p>
            <Link href="/chat" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-primary-700 font-semibold rounded-xl hover:bg-primary-50 transition-colors text-lg">
              Start a conversation
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}