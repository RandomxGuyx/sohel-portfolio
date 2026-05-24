import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FiFileText, FiGithub, FiMail, FiLinkedin } from 'react-icons/fi'
import { HiChevronDown } from 'react-icons/hi'

const ROLES = [
  'Full Stack Developer',
  'Java Backend Engineer',
  'Electronics & Communication Engineer',
  'Cloud Solutions Builder',
]

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const current = ROLES[roleIdx]
    let i = typing ? 0 : current.length
    const interval = setInterval(() => {
      if (typing) {
        setDisplayed(current.slice(0, i + 1))
        i++
        if (i === current.length) {
          clearInterval(interval)
          setTimeout(() => setTyping(false), 2000)
        }
      } else {
        setDisplayed(current.slice(0, i - 1))
        i--
        if (i === 0) {
          clearInterval(interval)
          setRoleIdx((r) => (r + 1) % ROLES.length)
          setTyping(true)
        }
      }
    }, typing ? 60 : 35)
    return () => clearInterval(interval)
  }, [roleIdx, typing])

  return (
    <div className="section-container min-h-screen relative">
      {/* Background glow orbs */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,255,255,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Status badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{
            background: 'rgba(5,8,22,0.8)',
            border: '1px solid rgba(0,255,255,0.25)',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span
            className="text-xs tracking-[0.3em] text-green-400"
            style={{ fontFamily: 'Share Tech Mono, monospace' }}
          >
            SYSTEM ONLINE · BANGALORE, INDIA
          </span>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          <div
            className="text-sm font-mono tracking-[0.6em] text-cyan-400 mb-3 uppercase"
            style={{ fontFamily: 'Share Tech Mono, monospace', opacity: 0.7 }}
          >
            INITIATING · PORTFOLIO ·
          </div>
          <div
            className="text-2xl md:text-4xl lg:text-5xl font-black tracking-[0.24em] leading-tight mb-2"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            <span
              style={{
                background: 'linear-gradient(135deg, #ffffff 30%, rgba(0,255,255,0.9) 60%, #a855f7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 30px rgba(0,255,255,0.3))',
              }}
            >
              SHAIK MOHAMMAD
            </span>
          </div>
          <h1
            className="text-7xl md:text-9xl lg:text-[10rem] font-black tracking-tight leading-none"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            <span className="holo-text">SOHEL</span>
          </h1>
        </motion.div>

        {/* Typing role */}
        <motion.div
          className="mt-8 mb-6 h-10 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span
            className="text-xl md:text-2xl font-semibold tracking-[0.1em] typing-cursor"
            style={{
              fontFamily: 'Rajdhani, sans-serif',
              color: 'rgba(0,255,255,0.85)',
            }}
          >
            {displayed}
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          className="max-w-2xl mx-auto text-base md:text-lg leading-relaxed mb-12"
          style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Rajdhani, sans-serif' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          ECE graduate building futuristic software systems, immersive interfaces,
          Java backends, and intelligent full-stack applications.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <a
            href="https://github.com/RandomxGuyx"
            target="_blank"
            rel="noreferrer"
            className="btn-cyber flex items-center gap-2"
          >
            <FiGithub className="text-base" /> GITHUB
          </a>
          <a href="mailto:smssohel.777@gmail.com" className="btn-cyber btn-cyber-purple flex items-center gap-2">
            <FiMail className="text-base" /> CONTACT
          </a>
          <a
            href="/ShaikMohammadSohelResume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-cyber flex items-center gap-2"
            style={{ color: '#22c55e', borderColor: 'rgba(34,197,94,0.4)', background: 'rgba(34,197,94,0.05)' }}
          >
            <FiFileText className="text-base" /> RESUME
          </a>
          <a
            href="https://linkedin.com/in/shaik-mohammad-sohel"
            target="_blank"
            rel="noreferrer"
            className="btn-cyber flex items-center gap-2"
            style={{ color: '#3b82f6', borderColor: 'rgba(59,130,246,0.4)', background: 'rgba(59,130,246,0.05)' }}
          >
            <FiLinkedin className="text-base" /> LINKEDIN
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          {[
            { value: '3+', label: 'PROJECTS' },
            { value: '13+', label: 'SKILLS' },
            { value: '3', label: 'INTERNSHIPS' },
          ].map((s, i) => (
            <div
              key={i}
              className="glass-card p-4 text-center"
            >
              <div
                className="text-2xl font-black mb-1"
                style={{ fontFamily: 'Orbitron, monospace', color: '#00ffff', textShadow: '0 0 12px rgba(0,255,255,0.6)' }}
              >
                {s.value}
              </div>
              <div
                className="text-xs tracking-[0.2em]"
                style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(255,255,255,0.4)' }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="flex flex-col items-center gap-2 opacity-50"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span
            className="text-xs tracking-[0.3em]"
            style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(0,255,255,0.6)' }}
          >
            SCROLL TO EXPLORE
          </span>
          <HiChevronDown className="text-cyan-400 text-xl" />
        </motion.div>
      </div>
    </div>
  )
}
