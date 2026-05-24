import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('INITIALIZING')

  const phases = ['INITIALIZING', 'LOADING ASSETS', 'BUILDING SCENE', 'ONLINE']

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100 }
        return p + 1.4
      })
    }, 30)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress < 25) setPhase(phases[0])
    else if (progress < 60) setPhase(phases[1])
    else if (progress < 90) setPhase(phases[2])
    else setPhase(phases[3])
  }, [progress])

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
      style={{ background: '#050816' }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      {/* Rotating rings */}
      <div className="relative flex items-center justify-center mb-12">
        {[120, 90, 60].map((size, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border"
            style={{
              width: size,
              height: size,
              borderColor: i === 0 ? 'rgba(0,255,255,0.3)' : i === 1 ? 'rgba(168,85,247,0.3)' : 'rgba(236,72,153,0.3)',
              borderStyle: i === 1 ? 'dashed' : 'solid',
            }}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 3 + i, repeat: Infinity, ease: 'linear' }}
          />
        ))}
        {/* Center core */}
        <motion.div
          className="w-8 h-8 rounded-full"
          style={{ background: 'radial-gradient(circle, #00ffff, #a855f7)' }}
          animate={{ scale: [1, 1.4, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </div>

      {/* Name */}
      <motion.div
        className="font-orbitron text-2xl md:text-4xl font-black tracking-[0.3em] mb-2"
        style={{ fontFamily: 'Orbitron, monospace' }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="neon-text-cyan">SOHEL</span>
      </motion.div>

      <div
        className="font-mono text-xs tracking-[0.4em] mb-10"
        style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(0,255,255,0.5)' }}
      >
        PORTFOLIO SYSTEM v2.0
      </div>

      {/* Progress bar */}
      <div className="w-64 md:w-80">
        <div className="flex justify-between mb-2">
          <span className="font-mono text-xs" style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(0,255,255,0.6)' }}>
            {phase}
          </span>
          <span className="font-mono text-xs" style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(0,255,255,0.6)' }}>
            {Math.round(progress)}%
          </span>
        </div>
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #06b6d4, #a855f7, #ec4899)',
              boxShadow: '0 0 10px rgba(0,255,255,0.8)',
            }}
          />
        </div>
      </div>

      {/* Corner decorations */}
      {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-8 h-8`}>
          <div
            className="absolute w-full h-full"
            style={{
              borderTop: i < 2 ? '1px solid rgba(0,255,255,0.4)' : 'none',
              borderBottom: i >= 2 ? '1px solid rgba(0,255,255,0.4)' : 'none',
              borderLeft: i % 2 === 0 ? '1px solid rgba(0,255,255,0.4)' : 'none',
              borderRight: i % 2 === 1 ? '1px solid rgba(0,255,255,0.4)' : 'none',
            }}
          />
        </div>
      ))}
    </motion.div>
  )
}
