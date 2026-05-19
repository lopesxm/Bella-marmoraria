'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { navLinks, empresa } from '@/lib/data'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('#home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
      const sections = ['home', 'sobre', 'marmore', 'galeria']
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveLink(`#${id}`)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
    setActiveLink(href)
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 px-4 bg-white transition-all duration-300 ${scrolled ? 'shadow-md' : ''}`}>
      <div className="container mx-auto flex justify-between items-center py-2">

        {/* Logo */}
        <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="block">
          <div className="w-[90px] h-[90px] md:w-[120px] md:h-[120px] relative">
            <Image
              src="/images/logo.png"
              alt="Bella Pedra"
              fill
              className="object-contain"
              priority
            />
          </div>
        </a>

        {/* Mobile hamburger */}
        <div className="md:hidden">
          <button
            className="w-10 h-10 flex items-center justify-center"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`h-0.5 w-full bg-primary transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`h-0.5 w-full bg-primary transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-full bg-primary transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`inline-flex items-center px-4 py-2 rounded-full font-semibold transition-all duration-200 ${
                activeLink === link.href
                  ? 'bg-primary text-white'
                  : 'text-primary hover:bg-gray-100'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 pb-4">
          <nav className="flex flex-col gap-1 pt-3 px-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-4 py-3 rounded-full font-semibold transition-all ${
                  activeLink === link.href
                    ? 'bg-primary text-white'
                    : 'text-primary hover:bg-gray-100'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={empresa.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 px-4 py-3 rounded-full bg-primary text-white font-semibold text-center"
            >
              Solicitar Orçamento
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
