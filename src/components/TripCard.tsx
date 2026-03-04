'use client'

import { useState } from 'react'
import TripModal from './TripModal'

interface Trip {
  id: string
  title: string
  description: string
  location: string
  lat: number
  lng: number
  user: { id: string; name: string }
  tripUsers?: { id: string }[]
}

export default function TripCard({ trip }: { trip: Trip }) {
  const [showModal, setShowModal] = useState(false)
  const participantCount = trip.tripUsers?.length || 0

  return (
    <>
      <div className="group card card-interactive overflow-hidden">
        {/* Header band */}
        <div className="relative h-36 bg-gradient-to-br from-primary-500 to-primary-700 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute top-3 right-3">
            <span className="badge-location">{trip.location}</span>
          </div>
          <div className="absolute bottom-3 left-4 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white text-xs font-semibold">
              {trip.user.name.charAt(0).toUpperCase()}
            </div>
            <span className="text-white/90 text-sm font-medium">{trip.user.name}</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          <h3 className="text-lg font-semibold text-slate-900 mb-1.5 group-hover:text-primary-700 transition-colors">
            {trip.title}
          </h3>
          <p className="text-slate-500 text-sm mb-4 line-clamp-2 leading-relaxed">
            {trip.description}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
              </svg>
              <span>{participantCount} joined</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              <span>Kerala</span>
            </div>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="btn btn-primary w-full text-sm"
          >
            View Details
            <svg className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>
      </div>

      {showModal && <TripModal trip={trip} onClose={() => setShowModal(false)} />}
    </>
  )
}