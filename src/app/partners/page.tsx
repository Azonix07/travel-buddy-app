'use client'

import { useEffect, useState } from 'react'
import NavBar from '@/components/NavBar'
import Link from 'next/link'

interface User {
  id: string
  name: string
  age: number | null
  gender: string | null
  place: string | null
  travelDestination: string | null
  travelStartDate: string | null
  travelEndDate: string | null
}

export default function PartnersPage() {
  const [partners, setPartners] = useState<User[]>([])
  const [filteredPartners, setFilteredPartners] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDestination, setSelectedDestination] = useState('')
  const [selectedGender, setSelectedGender] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const travelDestinations = [
    'Munnar', 'Kovalam', 'Wayanad', 'Fort Kochi', 'Alleppey',
    'Varkala', 'Periyar', 'Kumarakom', 'Backwaters', 'Hill Stations'
  ]

  useEffect(() => {
    fetchPartners()
  }, [])

  const fetchPartners = async () => {
    try {
      const res = await fetch('/api/users')
      const data = await res.json()
      setPartners(data)
      setFilteredPartners(data)
    } catch (error) {
      console.error('Failed to fetch partners:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let filtered = partners

    if (selectedDestination) {
      filtered = filtered.filter(p => p.travelDestination === selectedDestination)
    }

    if (selectedGender) {
      filtered = filtered.filter(p => p.gender === selectedGender)
    }

    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.place?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.travelDestination?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setFilteredPartners(filtered)
  }, [selectedDestination, selectedGender, searchQuery, partners])

  const clearFilters = () => {
    setSelectedDestination('')
    setSelectedGender('')
    setSearchQuery('')
  }

  return (
    <div className="min-h-screen bg-surface">
      <NavBar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Find travel partners</h1>
          <p className="text-slate-500">Discover people traveling to your dream destinations</p>
        </div>

        {/* Search & Filters */}
        <div className="card p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search */}
            <div className="flex-1 relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, city, or destination..."
                className="input pl-10"
              />
            </div>

            {/* Destination filter */}
            <select
              value={selectedDestination}
              onChange={(e) => setSelectedDestination(e.target.value)}
              className="input md:w-48"
            >
              <option value="">All destinations</option>
              {travelDestinations.map(dest => (
                <option key={dest} value={dest}>{dest}</option>
              ))}
            </select>

            {/* Gender filter */}
            <select
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value)}
              className="input md:w-36"
            >
              <option value="">All genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            {(selectedDestination || selectedGender || searchQuery) && (
              <button onClick={clearFilters} className="btn btn-ghost btn-sm text-slate-500">
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Results count */}
        <div className="mb-4 text-sm text-slate-500">
          {filteredPartners.length} partner{filteredPartners.length !== 1 ? 's' : ''} found
        </div>

        {/* Partners Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="spinner mb-3" />
            <p className="text-sm text-slate-400">Loading travelers...</p>
          </div>
        ) : filteredPartners.length === 0 ? (
          <div className="card p-12 text-center">
            <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-stone-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-slate-900 mb-1">No partners found</h3>
            <p className="text-sm text-slate-500 mb-4">Try adjusting your filters</p>
            <button onClick={clearFilters} className="btn btn-secondary btn-sm">Reset filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPartners.map(partner => (
              <div key={partner.id} className="card card-interactive p-5">
                {/* User info */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-semibold text-sm">
                    {partner.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 truncate">{partner.name}</h3>
                    <p className="text-xs text-slate-400">
                      {partner.age && `${partner.age}y`}
                      {partner.age && partner.gender && ' · '}
                      {partner.gender || ''}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2.5 mb-4">
                  <div className="flex items-center gap-2.5 text-sm">
                    <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span className="text-slate-600">{partner.place || 'Kerala'}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm">
                    <svg className="w-4 h-4 text-primary-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    <span className="text-slate-900 font-medium">{partner.travelDestination}</span>
                  </div>
                  {partner.travelStartDate && (
                    <div className="flex items-center gap-2.5 text-sm">
                      <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-slate-500 text-xs">{partner.travelStartDate} — {partner.travelEndDate}</span>
                    </div>
                  )}
                </div>

                {/* Action */}
                <Link
                  href="/chat"
                  className="btn btn-primary btn-sm w-full"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Message
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
