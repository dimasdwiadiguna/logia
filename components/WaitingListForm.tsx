'use client'

import { useState } from 'react'

export default function WaitingListForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  const inputClass = dark
    ? 'bg-navy-600 border border-navy-400 text-cream-50 placeholder-cream-300'
    : 'bg-white border border-warm-200 text-navy placeholder-[#9A9AAA]'

  if (submitted) {
    return (
      <div className={`flex items-center gap-3 ${dark ? 'text-cream-50' : 'text-navy'}`}>
        <div className="w-8 h-8 bg-terra/20 rounded-full flex items-center justify-center flex-shrink-0">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8l3 3 7-7" stroke={dark ? '#E8815D' : '#C8674A'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <p className="font-sans text-sm">
          Berhasil! Kami akan hubungi <strong>{email}</strong> segera.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="email@restoranmu.com"
        required
        className={`flex-1 px-5 py-4 rounded-full font-sans text-sm outline-none focus:ring-2 focus:ring-terra/40 ${inputClass}`}
      />
      <button type="submit" className="btn-terra whitespace-nowrap text-sm px-6 py-4">
        Daftar Gratis
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </form>
  )
}
