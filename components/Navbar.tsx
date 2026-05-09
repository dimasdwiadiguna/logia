'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-2xl font-bold text-navy">Logia</span>
          <span className="text-xs font-sans text-terra font-semibold tracking-wider uppercase bg-terra/10 px-2 py-0.5 rounded-full">
            Beta
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/for-solopreneur"
            className="font-sans text-sm text-[#4A4A5A] hover:text-navy transition-colors"
          >
            Usaha Rintisan
          </Link>
          <Link
            href="/for-brands"
            className="font-sans text-sm text-[#4A4A5A] hover:text-navy transition-colors"
          >
            Brand Multi-Cabang
          </Link>
          <Link href="/#fitur" className="font-sans text-sm text-[#4A4A5A] hover:text-navy transition-colors">
            Fitur
          </Link>
          <Link href="/#harga" className="font-sans text-sm text-[#4A4A5A] hover:text-navy transition-colors">
            Harga
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href="#waiting-list" className="btn-primary text-sm px-5 py-3">
            Daftar Waiting List
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-navy"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-warm-200 px-6 py-6 flex flex-col gap-5">
          <Link href="/for-solopreneur" className="font-sans text-navy font-medium" onClick={() => setMenuOpen(false)}>
            Usaha Rintisan
          </Link>
          <Link href="/for-brands" className="font-sans text-navy font-medium" onClick={() => setMenuOpen(false)}>
            Brand Multi-Cabang
          </Link>
          <Link href="/#fitur" className="font-sans text-navy font-medium" onClick={() => setMenuOpen(false)}>
            Fitur
          </Link>
          <Link href="/#harga" className="font-sans text-navy font-medium" onClick={() => setMenuOpen(false)}>
            Harga
          </Link>
          <a href="#waiting-list" className="btn-primary text-sm" onClick={() => setMenuOpen(false)}>
            Daftar Waiting List →
          </a>
        </div>
      )}
    </header>
  )
}
