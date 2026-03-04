'use client'

import { useEffect, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

interface UserLocation {
  id: string
  lat: number
  lng: number
  user: { name: string }
}

export default function MapComponent() {
  const [userLocations, setUserLocations] = useState<UserLocation[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    fetch('/api/locations')
      .then(res => res.json())
      .then(data => setUserLocations(data))
  }, [])

  useEffect(() => {
    if (!mounted || !userLocations.length) return

    // Initialize map
    const container = document.getElementById('map-container')
    if (!container) return

    // Remove existing map if present
    const existingMap = (L as any)._leafletById
    Object.values(existingMap || {}).forEach((map: any) => {
      try {
        map.remove()
      } catch (e) {
        // ignored
      }
    })

    const map = L.map('map-container').setView([10.8505, 76.2711], 5)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors'
    }).addTo(map)

    // Add markers for each user location
    userLocations.forEach(location => {
      const marker = L.marker([location.lat, location.lng])
        .bindPopup(`<div class="text-center p-2"><div class="font-bold text-blue-600">${location.user.name}</div><div class="text-xs text-gray-600">✈️ Active Traveler</div></div>`)
        .addTo(map)
    })

    return () => {
      try {
        map.remove()
      } catch (e) {
        // ignored
      }
    }
  }, [mounted, userLocations])

  if (!mounted) {
    return <div className="h-screen bg-gray-200 rounded-2xl animate-pulse flex items-center justify-center text-gray-600">🗺️ Loading live map...</div>
  }

  return (
    <div 
      id="map-container"
      style={{ 
        height: '100vh', 
        width: '100%', 
        borderRadius: '1rem',
        position: 'relative'
      }} 
    />
  )
}