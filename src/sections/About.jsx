import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { FiMapPin, FiMail, FiCode, FiCpu } from 'react-icons/fi'

const FACTS = [
  { icon: FiMapPin, label: 'LOCATION', value: 'Bangalore, India' },
  { icon: FiMail, label: 'EMAIL', value: 'smssohel.777@gmail.com' },
  { icon: FiCode, label: 'FOCUS', value: 'Java Full Stack' },
  { icon: FiCpu, label: 'BACKGROUND', value: 'ECE Engineering' },
]

export default function About() {
  return (
    <div className="section-container">
      <div className="max-w-6xl mx-auto w-full">
        <SectionTitle number="01" title="ABOUT ME" subtitle="SYSTEM PROFILE" />

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left - Avatar / visual */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              {/* Outer rings */}
              {[180, 210, 240].map((size, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full border"
                  style={{
                    width: size, height: size,
                    top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    borderColor: i === 0 ? 'rgba(0,255,255,0.3)' : i === 1 ? 'rgba(168,85,247,0.2)' : 'rgba(236,72,153,0.15)',
                    borderStyle: i === 1 ? 'dashed' : 'solid',
                  }}
                  animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                  transition={{ duration: 12 + i * 4, repeat: Infinity, ease: 'linear' }}
                />
              ))}

              {/* Avatar placeholder */}
              <div
                className="relative w-44 h-44 rounded-full flex items-center justify-center"
                style={{
                  background: 'radial-gradient(circle at 30% 30%, rgba(0,255,255,0.2), rgba(168,85,247,0.1), rgba(5,8,22,0.9))',
                  border: '2px solid rgba(0,255,255,0.3)',
                  boxShadow: '0 0 40px rgba(0,255,255,0.15), inset 0 0 40px rgba(168,85,247,0.1)',
                }}
              >
                <div
                  className="text-5xl font-black"
                  style={{
                    fontFamily: 'Orbitron, monospace',
                    background: 'linear-gradient(135deg, #00ffff, #a855f7)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  SOHEL
                </div>
                {/* HUD corners */}
                <div className="hud-corner hud-corner-tl" />
                <div className="hud-corner hud-corner-tr" />
                <div className="hud-corner hud-corner-bl" />
                <div className="hud-corner hud-corner-br" />
              </div>
            </div>
          </motion.div>

          {/* Right - Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {/* Info card */}
            <div className="glass-card p-6 mb-6 relative">
              <div className="hud-corner hud-corner-tl" />
              <div className="hud-corner hud-corner-tr" />
              <div className="hud-corner hud-corner-bl" />
              <div className="hud-corner hud-corner-br" />

              <div
                className="text-xs font-mono tracking-[0.3em] mb-3"
                style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(0,255,255,0.5)' }}
              >
                // PROFILE.INIT
              </div>
              <p
                className="text-base md:text-lg leading-relaxed"
                style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'Rajdhani, sans-serif', fontWeight: 400 }}
              >
                Electronics and Communication Engineering graduate passionate about
                futuristic software systems, immersive interfaces, Java backend engineering,
                cloud technologies, and intelligent full-stack applications.
              </p>
              <p
                className="text-base mt-4 leading-relaxed"
                style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Rajdhani, sans-serif' }}
              >
                NPTEL & APSSDC certified with internship experience across Java Full Stack,
                AWS Cloud, and Embedded Systems. Currently seeking entry-level Software Engineer roles.
              </p>
            </div>

            {/* Facts grid */}
            <div className="grid grid-cols-2 gap-3">
              {FACTS.map((f, i) => (
                <motion.div
                  key={i}
                  className="glass-card p-4 flex items-start gap-3"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  whileHover={{ borderColor: 'rgba(0,255,255,0.4)', scale: 1.02 }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(0,255,255,0.08)', border: '1px solid rgba(0,255,255,0.2)' }}
                  >
                    <f.icon className="text-sm" style={{ color: '#00ffff' }} />
                  </div>
                  <div>
                    <div
                      className="text-xs tracking-[0.2em] mb-1"
                      style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(0,255,255,0.5)' }}
                    >
                      {f.label}
                    </div>
                    <div className="text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.8)' }}>
                      {f.value}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
