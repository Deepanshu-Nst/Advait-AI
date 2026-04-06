'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Industries', href: '#industries' },
    { label: 'Approach', href: '#approach' },
  ]

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'backdrop-blur-xl bg-black/40 border-b border-[#00D1FF]/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent border-b border-transparent'
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-10 h-20 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#"
          className="text-xl font-bold text-white tracking-widest uppercase focus:outline-none"
        >
          ADVait AI
        </motion.a>

        {/* Nav items - hidden on mobile */}
        <nav className="hidden md:flex items-center gap-10" aria-label="Main navigation">
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              className="text-gray-400 hover:text-[#00D1FF] text-xs uppercase tracking-widest font-mono transition-colors focus:outline-none"
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        {/* CTA Button */}
        <motion.a
          href="#contact"
          className="px-6 py-3 bg-[#050505] border border-gray-800 text-gray-300 rounded-full text-xs font-mono uppercase tracking-[0.2em] hover:border-[#00D1FF] hover:text-white transition-colors focus:outline-none"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          Initialize
        </motion.a>
      </div>
    </motion.header>
  )
}
