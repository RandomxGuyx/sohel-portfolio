import { motion } from 'framer-motion'

export default function SectionTitle({ number, title, subtitle }) {
  return (
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7 }}
    >
      <div
        className="inline-block text-xs font-mono tracking-[0.5em] mb-3 px-4 py-1 rounded-full"
        style={{
          fontFamily: 'Share Tech Mono, monospace',
          color: 'rgba(0,255,255,0.6)',
          border: '1px solid rgba(0,255,255,0.2)',
          background: 'rgba(0,255,255,0.05)',
        }}
      >
        {number} // {subtitle}
      </div>
      <h2
        className="text-4xl md:text-6xl font-black tracking-[0.1em] uppercase"
        style={{ fontFamily: 'Orbitron, monospace' }}
      >
        <span className="holo-text">{title}</span>
      </h2>
      <div
        className="mx-auto mt-4 h-px w-32"
        style={{
          background: 'linear-gradient(90deg, transparent, #00ffff, #a855f7, transparent)',
        }}
      />
    </motion.div>
  )
}
