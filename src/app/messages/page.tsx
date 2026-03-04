'use client'

import { useState } from 'react'
import NavBar from '@/components/NavBar'

interface Message {
  id: string
  sender: string
  text: string
  timestamp: Date
  isCoordinator: boolean
}

interface Coordinator {
  id: string
  name: string
  tripTitle: string
  tripLocation: string
}

export default function MessagesPage() {
  const [selectedCoordinator, setSelectedCoordinator] = useState<Coordinator | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState('')

  const coordinators: Coordinator[] = [
    { id: '1', name: 'Alice Johnson', tripTitle: 'Backpacking in Munnar', tripLocation: 'Munnar' },
    { id: '2', name: 'Bob Smith', tripTitle: 'Beach Hopping in Kovalam', tripLocation: 'Kovalam' },
    { id: '3', name: 'Charlie Brown', tripTitle: 'Cultural Tour of Fort Kochi', tripLocation: 'Kochi' },
  ]

  const handleSelectCoordinator = (coordinator: Coordinator) => {
    setSelectedCoordinator(coordinator)
    setMessages([
      {
        id: '1',
        sender: coordinator.name,
        text: `Hi! I'm organizing a trip to ${coordinator.tripLocation}. Would you like to join?`,
        timestamp: new Date(Date.now() - 3600000),
        isCoordinator: true,
      }
    ])
    setInputText('')
  }

  const handleSendMessage = () => {
    if (!inputText.trim() || !selectedCoordinator) return

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'You',
      text: inputText,
      timestamp: new Date(),
      isCoordinator: false,
    }

    setMessages([...messages, newMessage])
    setInputText('')

    setTimeout(() => {
      const responses = [
        "That sounds great! When are you planning to travel?",
        "Perfect! We have an amazing itinerary planned.",
        "I'm glad you're interested. Let me share more details about the trip.",
        "Great! You'll love it there. What's your budget?",
      ]
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: selectedCoordinator.name,
        text: randomResponse,
        timestamp: new Date(),
        isCoordinator: true,
      }])
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-surface">
      <NavBar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Messages</h1>
          <p className="text-sm text-slate-500 mt-0.5">Chat with trip coordinators</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[640px]">
          {/* Coordinators List */}
          <div className="card p-3 overflow-y-auto">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2 mb-3">Organizers</p>
            <div className="space-y-1">
              {coordinators.map(coordinator => (
                <button
                  key={coordinator.id}
                  onClick={() => handleSelectCoordinator(coordinator)}
                  className={`w-full p-3 rounded-lg text-left transition-colors ${
                    selectedCoordinator?.id === coordinator.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-slate-600 hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-medium ${
                      selectedCoordinator?.id === coordinator.id ? 'bg-primary-100 text-primary-700' : 'bg-stone-100 text-stone-500'
                    }`}>
                      {coordinator.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{coordinator.name}</div>
                      <div className="text-xs text-slate-400 truncate">{coordinator.tripTitle}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="md:col-span-2 card flex flex-col overflow-hidden">
            {!selectedCoordinator ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-stone-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <p className="text-sm text-slate-400">Select a coordinator to start chatting</p>
                </div>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="px-5 py-3.5 border-b border-stone-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-medium">
                    {selectedCoordinator.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">{selectedCoordinator.name}</h2>
                    <p className="text-xs text-slate-400">{selectedCoordinator.tripTitle}</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 px-5 py-4 overflow-y-auto space-y-3">
                  {messages.map(message => (
                    <div
                      key={message.id}
                      className={`flex ${message.isCoordinator ? 'justify-start' : 'justify-end'}`}
                    >
                      <div className={`max-w-xs px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        message.isCoordinator
                          ? 'bg-stone-100 text-slate-700 rounded-bl-md'
                          : 'bg-primary-600 text-white rounded-br-md'
                      }`}>
                        <p>{message.text}</p>
                        <p className={`text-xs mt-1 ${message.isCoordinator ? 'text-slate-400' : 'text-primary-200'}`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <div className="px-4 py-3 border-t border-stone-100 flex gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type your message..."
                    className="input"
                  />
                  <button onClick={handleSendMessage} className="btn btn-primary px-5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
