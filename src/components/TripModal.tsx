'use client'

import { useState } from 'react'

interface Trip {
  id: string
  title: string
  description: string
  location: string
  lat: number
  lng: number
  user: { id: string; name: string }
}

export default function TripModal({ trip, onClose }: { trip: Trip; onClose: () => void }) {
  const [joined, setJoined] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleJoin = () => {
    setLoading(true)
    setTimeout(() => {
      setJoined(!joined)
      setLoading(false)
    }, 500)
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="card max-w-2xl w-full max-h-[85vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative h-48 bg-gradient-to-br from-primary-500 to-primary-700 overflow-hidden rounded-t-2xl -mx-[1px] -mt-[1px]">
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 bg-white/20 hover:bg-white/30 backdrop-blur rounded-full flex items-center justify-center text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="absolute bottom-5 left-6 right-6">
            <h2 className="text-2xl font-bold text-white mb-2">{trip.title}</h2>
            <span className="badge-location">{trip.location}</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {/* Organizer */}
          <div className="flex items-center gap-3 mb-6 p-3 bg-stone-50 rounded-xl">
            <div className="w-11 h-11 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-semibold">
              {trip.user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="font-semibold text-slate-900">{trip.user.name}</div>
              <div className="text-xs text-slate-400">Trip Organizer</div>
            </div>
          </div>

          {/* About */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">About this trip</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{trip.description}</p>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="p-4 bg-stone-50 rounded-xl">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-7 h-7 rounded-lg bg-primary-100 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-primary-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
              </div>
              <div className="text-xs text-slate-400">Destination</div>
              <div className="text-sm font-semibold text-slate-900">{trip.location}, Kerala</div>
            </div>
            <div className="p-4 bg-stone-50 rounded-xl">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-7 h-7 rounded-lg bg-accent-100 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-accent-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                  </svg>
                </div>
              </div>
              <div className="text-xs text-slate-400">Coordinates</div>
              <div className="text-sm font-semibold text-slate-900">{trip.lat.toFixed(4)}, {trip.lng.toFixed(4)}</div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleJoin}
              disabled={loading}
              className={`btn flex-1 ${
                joined ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'btn-primary'
              } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <div className="spinner" />
              ) : joined ? (
                <>
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Joined
                </>
              ) : (
                'Join Trip'
              )}
            </button>
            <button onClick={onClose} className="btn btn-secondary">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}