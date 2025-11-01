'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')
    
    try {
      const { error } = await supabase
        .from('waitlist')
        .insert([{ email: email.toLowerCase() }])
      
      if (error) {
        if (error.code === '23505') {
          setErrorMessage('This email is already on the waitlist!')
        } else {
          setErrorMessage('Something went wrong. Please try again.')
        }
        setStatus('error')
      } else {
        setStatus('success')
      }
    } catch (error) {
      setErrorMessage('Something went wrong. Please try again.')
      setStatus('error')
    }
  }
  
  if (status === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white p-8 rounded-2xl shadow-2xl">
            <div className="text-center">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-bold mb-2">You're on the list!</h2>
              <p className="text-slate-600 mb-4">
                We'll email <strong>{email}</strong> when MeetingMind launches.
              </p>
              <p className="text-sm text-slate-500">
                We're building something that turns meetings into completed tasks.
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Stop Searching Transcripts.
            <br />
            <span className="text-blue-400">Start Getting Things Done.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-8">
            Meeting tools give you everything. MeetingMind gives you what matters: your action items, delivered to your inbox.
          </p>
          
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            No more 30-page transcripts. No more searching for what was I supposed to do? Just personalized emails with your tasks.
          </p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md mx-auto mb-12">
          <h2 className="text-2xl font-bold mb-2">Join the Beta Waitlist</h2>
          <p className="text-slate-600 mb-6">Be the first to try MeetingMind</p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 text-lg"
              required
              disabled={status === 'loading'}
            />
            
            {status === 'error' && (
              <p className="text-red-600 text-sm">{errorMessage}</p>
            )}
            
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              {status === 'loading' ? 'Joining...' : 'Request Early Access'}
            </button>
          </form>
          
          <div className="mt-6 pt-6 border-t border-slate-200">
            <p className="text-sm text-slate-600 font-semibold mb-2">
              The Problem with Meeting Tools Today:
            </p>
            <div className="space-y-2 text-sm text-slate-600">
              <p>✗ Everyone gets the full transcript</p>
              <p>✗ Action items buried in 30 pages</p>
              <p>✗ You search: What am I supposed to do?</p>
            </div>
            <p className="text-sm font-semibold text-slate-900 mt-4">
              ✓ MeetingMind: Each person gets ONLY their tasks
            </p>
          </div>
        </div>
        
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 max-w-2xl mx-auto">
          <p className="text-slate-300 mb-3">
            <span className="text-white font-semibold">Works with your existing tools:</span>
          </p>
          <p className="text-slate-400 text-sm mb-4">
            Zoom • Google Meet • Microsoft Teams • Fireflies
          </p>
          <p className="text-slate-300 text-sm italic">
            We don't replace your meeting recorder. We're the action layer on top of it.
          </p>
        </div>
        
        <div className="mt-12 text-slate-400 text-sm">
          <span className="text-white font-bold text-lg">70%</span> of meeting action items are forgotten or never completed.
          <br />
          <span className="text-slate-500">We're fixing that.</span>
        </div>
      </div>
    </div>
  )
}