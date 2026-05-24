import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const LINKS = [
  { id: 'hero', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'experience', label: 'EXP' },
  { id: 'contact', label: 'CONTACT' },
]

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      >
        <div
          className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3 rounded-full"
          style={{
            background: scrolled ? 'rgba(5,8,22,0.85)' : 'rgba(5,8,22,0.4)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(0,255,255,0.15)',
            boxShadow: scrolled ? '0 0 30px rgba(0,255,255,0.1)' : 'none',
            transition: 'all 0.4s ease',
          }}
        >
          {/* Logo */}
          <button onClick={() => scrollTo('hero')} className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: 'radial-gradient(circle, rgba(0,255,255,0.3), rgba(168,85,247,0.1))',
                border: '1px solid rgba(0,255,255,0.4)',
              }}
            >
              <div className="w-2 h-2 rounded-full" style={{ background: '#00ffff', boxShadow: '0 0 8px #00ffff' }} />
            </div>
            <span
              className="font-black tracking-[0.18em] text-sm"
              style={{ fontFamily: 'Orbitron, monospace', color: '#00ffff' }}
            >
              SOHEL
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="relative px-4 py-2 text-xs font-semibold tracking-[0.15em] transition-all duration-300"
                style={{
                  fontFamily: 'Orbitron, monospace',
                  color: activeSection === link.id ? '#00ffff' : 'rgba(255,255,255,0.5)',
                  textShadow: activeSection === link.id ? '0 0 12px rgba(0,255,255,0.8)' : 'none',
                }}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4/5 rounded-full"
                    style={{ background: 'linear-gradient(90deg, transparent, #00ffff, transparent)' }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* CTA */}
          <a
            href="mailto:smssohel.777@gmail.com"
            className="hidden md:flex btn-cyber text-xs"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            HIRE ME
          </a>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-cyan-400 text-2xl"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{ background: 'rgba(5,8,22,0.97)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            {LINKS.map((link, i) => (
              <motion.button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="py-4 text-2xl font-black tracking-[0.3em] transition-colors"
                style={{
                  fontFamily: 'Orbitron, monospace',
                  color: activeSection === link.id ? '#00ffff' : 'rgba(255,255,255,0.6)',
                  textShadow: activeSection === link.id ? '0 0 20px rgba(0,255,255,0.8)' : 'none',
                }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.08 }}
              >
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
