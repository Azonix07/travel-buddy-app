'use client'

import { useState } from 'react'
import NavBar from '@/components/NavBar'

interface Message {
  id: number
  text: string
  sender: 'user' | 'ai'
}

interface DemoPerson {
  name: string
  destination: string
  responses: string[]
}

const demoPeople: DemoPerson[] = [
  {
    name: 'Ananya Nair',
    destination: 'Munnar',
    responses: [
      "Hi! I'm Ananya, heading to Munnar next month!",
      "I'm so excited about the tea plantations and misty mornings!",
      "Are you interested in trekking? I love outdoor activities!",
      "Let's exchange contact details and plan the trip together!",
      "How long are you planning to stay? I'm thinking 5-7 days.",
    ]
  },
  {
    name: 'Arjun Menon',
    destination: 'Munnar',
    responses: [
      "Hey! Planning a trip to Munnar with friends. You interested?",
      "We're booking a villa with nature views. Very peaceful!",
      "I love photography, so bringing all my camera gear.",
      "Let's meet at Eravikulam National Park for sunrise!",
      "The weather is perfect for outdoor adventures there.",
    ]
  },
  {
    name: 'Priya Sharma',
    destination: 'Kovalam',
    responses: [
      "Beach lover here! Kovalam is calling me.",
      "Love trying water sports and beach activities!",
      "Have you done paragliding before? It's amazing!",
      "The sunset views at Kovalam are absolutely stunning!",
      "Let's hang out at the beach shacks and try local food!",
    ]
  },
]

const aiResponses = [
  "That sounds like a great trip! Tell me more about your interests.",
  "Kerala's backwaters are perfect for a relaxing getaway!",
  "Which destination interests you the most - mountains or beaches?",
  "I recommend visiting during October-March for the best weather!",
  "Local cuisine is amazing - try appam, stew, and seafood!",
  "Have you considered a houseboat cruise on the backwaters?",
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hello! Choose who you'd like to chat with, or ask me anything about Kerala travel.", sender: 'ai' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [selectedPerson, setSelectedPerson] = useState<DemoPerson | null>(null)
  const [personResponseIndex, setPersonResponseIndex] = useState(0)

  const startChatWithPerson = (person: DemoPerson) => {
    setSelectedPerson(person)
    setMessages([
      { id: 1, text: `Hi! I'm ${person.name}, heading to ${person.destination}!`, sender: 'ai' }
    ])
    setPersonResponseIndex(0)
    setInput('')
  }

  const sendMessage = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user'
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    setTimeout(() => {
      let responseText: string

      if (selectedPerson) {
        const responses = selectedPerson.responses
        const nextIndex = personResponseIndex < responses.length ? personResponseIndex : Math.floor(Math.random() * responses.length)
        responseText = responses[nextIndex]
        setPersonResponseIndex(nextIndex + 1)
      } else {
        responseText = aiResponses[Math.floor(Math.random() * aiResponses.length)]
      }

      const aiResponse: Message = {
        id: messages.length + 2,
        text: responseText,
        sender: 'ai'
      }
      setMessages(prev => [...prev, aiResponse])
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-surface">
      <NavBar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Chat</h1>
          <p className="text-sm text-slate-500 mt-0.5">Talk with AI or connect with fellow travelers</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[640px]">
          {/* Sidebar */}
          <div className="card p-3 lg:col-span-1 overflow-y-auto">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2 mb-3">Travelers</p>
            <div className="space-y-1">
              <button
                onClick={() => {
                  setSelectedPerson(null)
                  setMessages([{ id: 1, text: "Hello! Choose who you'd like to chat with, or ask me anything about Kerala travel.", sender: 'ai' }])
                }}
                className={`w-full p-3 rounded-lg text-left transition-colors ${
                  !selectedPerson ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-stone-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                    !selectedPerson ? 'bg-primary-100 text-primary-700' : 'bg-stone-100 text-stone-500'
                  }`}>
                    AI
                  </div>
                  <div>
                    <div className="text-sm font-medium">AI Assistant</div>
                    <div className="text-xs text-slate-400">Travel help</div>
                  </div>
                </div>
              </button>
              {demoPeople.map((person, idx) => (
                <button
                  key={idx}
                  onClick={() => startChatWithPerson(person)}
                  className={`w-full p-3 rounded-lg text-left transition-colors ${
                    selectedPerson?.name === person.name
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-slate-600 hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                      selectedPerson?.name === person.name ? 'bg-primary-100 text-primary-700' : 'bg-stone-100 text-stone-500'
                    }`}>
                      {person.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{person.name}</div>
                      <div className="text-xs text-slate-400">{person.destination}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="card lg:col-span-3 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="px-5 py-3.5 border-b border-stone-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-medium">
                {selectedPerson ? selectedPerson.name.charAt(0) : 'AI'}
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  {selectedPerson ? selectedPerson.name : 'AI Travel Assistant'}
                </h2>
                {selectedPerson && <p className="text-xs text-slate-400">Going to {selectedPerson.destination}</p>}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 px-5 py-4 overflow-y-auto space-y-3">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs lg:max-w-sm px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    message.sender === 'user'
                      ? 'bg-primary-600 text-white rounded-br-md'
                      : 'bg-stone-100 text-slate-700 rounded-bl-md'
                  }`}>
                    {message.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-stone-100 text-slate-500 px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex space-x-1.5">
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}} />
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-stone-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder={selectedPerson ? `Message ${selectedPerson.name}...` : "Ask about Kerala travel..."}
                  className="input"
                />
                <button onClick={sendMessage} className="btn btn-primary px-5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}