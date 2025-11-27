'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<any[]>([])
  const [connectionStatus, setConnectionStatus] = useState('Testing...')

  const testConnection = async () => {
    try {
      const response = await fetch(process.env.NEXT_PUBLIC_SUPABASE_URL + '/rest/v1/messages', {
        headers: {
          'Authorization': `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
          'apikey': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        },
      })
      if (response.ok) {
        setConnectionStatus('✓ Connected to Supabase')
      } else {
        setConnectionStatus(`✗ Server responded with ${response.status}`)
      }
    } catch (err) {
      setConnectionStatus(`✗ Cannot reach Supabase at ${process.env.NEXT_PUBLIC_SUPABASE_URL}`)
    }
  }

  const fetchMessages = async () => {
    const { data, error } = await supabase.from('messages').select('*').order('created_at', { ascending: false })
    if (error) {
      console.error('Error fetching messages:', error.message || error)
      console.error('Full error:', JSON.stringify(error))
    } else {
      setMessages(data || [])
    }
  }

  useEffect(() => {
    testConnection()
    fetchMessages()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return

    setLoading(true)
    const { error } = await supabase.from('messages').insert({ content: text.trim() })
    setLoading(false)

    if (error) {
      alert('Error saving message: ' + error.message)
    } else {
      alert('Message saved successfully!')
      setText('')
      fetchMessages() // Refresh the list
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-6 py-32 px-16 bg-white dark:bg-black rounded-lg shadow-lg">
        <h1 className="text-2xl font-semibold">Supabase Test Site</h1>
        <p className={`text-sm ${connectionStatus.includes('✓') ? 'text-green-600' : 'text-red-600'}`}>
          {connectionStatus}
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-md">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter your message..."
            className="p-3 border border-gray-300 rounded-md resize-none"
            rows={4}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save to Database'}
          </button>
        </form>
        <div className="w-full max-w-md">
          <h2 className="text-lg font-semibold mb-2">Saved Messages:</h2>
          {messages.length === 0 ? (
            <p>No messages yet.</p>
          ) : (
            <ul className="space-y-2">
              {messages.map((msg) => (
                <li key={msg.id} className="p-2 bg-gray-100 rounded-md">
                  {msg.content}
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  )
}
