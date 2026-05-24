import { motion } from 'framer-motion'
import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import { FiFileText, FiGithub, FiLinkedin, FiMail, FiPhone, FiSend } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'

const LINKS = [
  {
    icon: FiPhone,
    label: 'PHONE',
    value: '+91 97015 50108',
    href: 'tel:+919701550108',
    color: '#22c55e',
  },
  {
    icon: FiMail,
    label: 'EMAIL',
    value: 'smssohel.777@gmail.com',
    href: 'mailto:smssohel.777@gmail.com',
    color: '#00ffff',
  },
  {
    icon: FiGithub,
    label: 'GITHUB',
    value: 'RandomxGuyx',
    href: 'https://github.com/RandomxGuyx',
    color: '#ffffff',
  },
  {
    icon: FiLinkedin,
    label: 'LINKEDIN',
    value: 'shaik-mohammad-sohel',
    href: 'https://linkedin.com/in/shaik-mohammad-sohel',
    color: '#0077b5',
  },
  {
    icon: SiLeetcode,
    label: 'LEETCODE',
    value: 'ShaikMohammadSohel',
    href: 'https://leetcode.com/u/ShaikMohammadSohel',
    color: '#ffa116',
  },
  {
    icon: FiFileText,
    label: 'RESUME',
    value: 'ShaikMohammadSohelResume.pdf',
    href: '/ShaikMohammadSohelResume.pdf',
    color: '#a855f7',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.email}`)
    const mailtoLink = `mailto:smssohel.777@gmail.com?subject=${subject}&body=${body}`
    window.location.href = mailtoLink
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <div className="section-container">
      <div className="max-w-5xl mx-auto w-full">
        <SectionTitle number="05" title="CONTACT" subtitle="OPEN CHANNEL" />

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass-card p-6 mb-6 relative">
              <div className="hud-corner hud-corner-tl" />
              <div className="hud-corner hud-corner-tr" />
              <div
                className="text-xs font-mono tracking-[0.3em] mb-3"
                style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(0,255,255,0.5)' }}
              >
                // TRANSMISSION.OPEN
              </div>
              <h3
                className="text-2xl font-black mb-3"
                style={{ fontFamily: 'Orbitron, monospace', color: 'white' }}
              >
                LET'S BUILD <span className="neon-text-cyan">SOMETHING</span>
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Rajdhani' }}
              >
                Available for entry-level Java Full Stack Developer or Software Engineer roles.
                Open to collaborations, freelance projects, and internship opportunities.
              </p>
            </div>

            {/* Social links */}
            <div className="space-y-3">
              {LINKS.map((link, i) => (
                <motion.a
                  key={i}
                  href={link.href}
                  target={link.href.startsWith('http') || link.href.endsWith('.pdf') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="glass-card p-4 flex items-center gap-4 group transition-all"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ x: 4, borderColor: `${link.color}40` }}
                  style={{ textDecoration: 'none', display: 'flex' }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${link.color}15`,
                      border: `1px solid ${link.color}30`,
                    }}
                  >
                    <link.icon style={{ color: link.color, fontSize: '1.1rem' }} />
                  </div>
                  <div className="flex-1">
                    <div
                      className="text-xs tracking-[0.2em] mb-0.5"
                      style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(255,255,255,0.35)' }}
                    >
                      {link.label}
                    </div>
                    <div
                      className="text-sm font-semibold transition-colors"
                      style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'Rajdhani' }}
                    >
                      {link.value}
                    </div>
                  </div>
                  <div style={{ color: `${link.color}60`, fontSize: '0.75rem', fontFamily: 'Share Tech Mono, monospace' }}>
                    →
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="glass-card p-6 relative">
              <div className="hud-corner hud-corner-tl" />
              <div className="hud-corner hud-corner-tr" />
              <div className="hud-corner hud-corner-bl" />
              <div className="hud-corner hud-corner-br" />

              <div
                className="text-xs font-mono tracking-[0.3em] mb-5"
                style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(0,255,255,0.5)' }}
              >
                // MESSAGE.COMPOSE
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { key: 'name', label: 'YOUR NAME', type: 'text', placeholder: 'John Doe' },
                  { key: 'email', label: 'EMAIL ADDRESS', type: 'email', placeholder: 'john@example.com' },
                ].map((field) => (
                  <div key={field.key}>
                    <label
                      className="block text-xs tracking-[0.2em] mb-1.5"
                      style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(0,255,255,0.5)' }}
                    >
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.key]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(0,255,255,0.15)',
                        color: 'rgba(255,255,255,0.85)',
                        fontFamily: 'Rajdhani, sans-serif',
                      }}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(0,255,255,0.4)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(0,255,255,0.15)')}
                    />
                  </div>
                ))}

                <div>
                  <label
                    className="block text-xs tracking-[0.2em] mb-1.5"
                    style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(0,255,255,0.5)' }}
                  >
                    MESSAGE
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Your message..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none resize-none transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(0,255,255,0.15)',
                      color: 'rgba(255,255,255,0.85)',
                      fontFamily: 'Rajdhani, sans-serif',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'rgba(0,255,255,0.4)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(0,255,255,0.15)')}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-cyber justify-center"
                  style={{ fontFamily: 'Orbitron, monospace' }}
                >
                  {sent ? (
                    '✓ TRANSMISSION SENT'
                  ) : (
                    <>
                      <FiSend className="text-sm" /> SEND TRANSMISSION
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="text-center mt-20 pb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div
            className="h-px w-full mb-8"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(0,255,255,0.3), transparent)' }}
          />
          <div
            className="text-xs tracking-[0.5em]"
            style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(255,255,255,0.2)' }}
          >
            © 2025 SHAIK MOHAMMAD SOHEL · DESIGNED IN DEEP SPACE · BANGALORE, INDIA
          </div>
        </motion.div>
      </div>
    </div>
  )
}
