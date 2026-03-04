'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [place, setPlace] = useState('')
  const [travelDestination, setTravelDestination] = useState('')
  const [travelStartDate, setTravelStartDate] = useState('')
  const [travelEndDate, setTravelEndDate] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        email, 
        password, 
        name,
        age: age ? parseInt(age) : null,
        gender,
        place,
        travelDestination,
        travelStartDate,
        travelEndDate,
      }),
    })
    if (res.ok) {
      router.push('/login')
    } else {
      const data = await res.json()
      alert(data.error)
    }
  }

  const keralaCities = [
    'Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Kollam', 'Thrissur',
    'Kannur', 'Alappuzha', 'Palakkad', 'Malappuram', 'Idukki',
    'Wayanad', 'Kasaragod', 'Kottayam', 'Pathanamthitta', 'Ernakulam'
  ]

  const travelDestinations = [
    'Munnar', 'Kovalam', 'Wayanad', 'Fort Kochi', 'Alleppey',
    'Varkala', 'Periyar', 'Kumarakom', 'Backwaters', 'Hill Stations'
  ]

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/login" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-primary-600 mb-6 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to sign in
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Create your account</h1>
          <p className="text-slate-500">Fill in your details to join the travel community</p>
        </div>

        {/* Form Card */}
        <div className="card p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Account Section */}
            <div>
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Account</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Full name</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input" placeholder="Your full name" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="you@example.com" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" placeholder="Create a password" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Age</label>
                  <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="input" placeholder="Your age" min="18" max="100" />
                </div>
              </div>
            </div>

            <hr className="border-stone-100" />

            {/* Personal Section */}
            <div>
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Personal</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Gender</label>
                  <select value={gender} onChange={(e) => setGender(e.target.value)} className="input">
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Current city</label>
                  <select value={place} onChange={(e) => setPlace(e.target.value)} className="input" required>
                    <option value="">Select your city</option>
                    {keralaCities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <hr className="border-stone-100" />

            {/* Travel Section */}
            <div>
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Travel plans</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Destination</label>
                  <select value={travelDestination} onChange={(e) => setTravelDestination(e.target.value)} className="input" required>
                    <option value="">Select destination</option>
                    {travelDestinations.map(dest => (
                      <option key={dest} value={dest}>{dest}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Start date</label>
                  <input type="date" value={travelStartDate} onChange={(e) => setTravelStartDate(e.target.value)} className="input" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">End date</label>
                  <input type="date" value={travelEndDate} onChange={(e) => setTravelEndDate(e.target.value)} className="input" required />
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full py-3 text-base mt-2">
              Create account
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link href="/login" className="text-primary-600 hover:text-primary-700 font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  )
}