import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import {
  SiReact, SiJavascript, SiSpringboot, SiPostgresql, SiMysql, SiDocker,
  SiTailwindcss, SiGithub, SiVercel, SiPostman, SiLinux
} from 'react-icons/si'
import { FaJava, FaCode, FaAws } from 'react-icons/fa'

const SKILLS = [
  { name: 'React.js', icon: SiReact, color: '#61dafb', level: 85 },
  { name: 'Java', icon: FaJava, color: '#f89820', level: 88 },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#6db33f', level: 82 },
  { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e', level: 80 },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791', level: 75 },
  { name: 'MySQL', icon: SiMysql, color: '#4479a1', level: 78 },
  { name: 'Docker', icon: SiDocker, color: '#2496ed', level: 70 },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8', level: 90 },
  { name: 'AWS', icon: FaAws, color: '#ff9900', level: 68 },
  { name: 'REST APIs', icon: SiPostman, color: '#ff6c37', level: 85 },
  { name: 'GitHub', icon: SiGithub, color: '#ffffff', level: 88 },
  { name: 'Vercel', icon: SiVercel, color: '#ffffff', level: 80 },
  { name: 'Linux', icon: SiLinux, color: '#fcc624', level: 72 },
  { name: 'GSAP / Framer', icon: FaCode, color: '#88ce02', level: 75 },
]

function SkillCard({ skill, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="glass-card p-5 relative overflow-hidden group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4, scale: 1.02 }}
    >
      {/* Hover glow */}
      {hovered && (
        <div
          className="absolute inset-0 pointer-events-none rounded-xl"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${skill.color}10, transparent 70%)`,
            border: `1px solid ${skill.color}40`,
          }}
        />
      )}

      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{
            background: `${skill.color}15`,
            border: `1px solid ${skill.color}30`,
            boxShadow: hovered ? `0 0 12px ${skill.color}40` : 'none',
            transition: 'box-shadow 0.3s',
          }}
        >
          <skill.icon style={{ color: skill.color, fontSize: '1.25rem' }} />
        </div>
        <div>
          <div
            className="text-sm font-semibold"
            style={{ color: hovered ? 'white' : 'rgba(255,255,255,0.85)', fontFamily: 'Rajdhani' }}
          >
            {skill.name}
          </div>
          <div
            className="text-xs"
            style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(255,255,255,0.3)' }}
          >
            LVL {skill.level}%
          </div>
        </div>
      </div>

      {/* Skill bar */}
      <div className="skill-bar-track">
        <motion.div
          className="skill-bar-fill"
          style={{ background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})` }}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 + index * 0.04, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <div className="section-container">
      <div className="max-w-6xl mx-auto w-full">
        <SectionTitle number="02" title="SKILLS" subtitle="TECH STACK" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {SKILLS.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>

        {/* Legend */}
        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          {['Frontend', 'Backend', 'Database', 'DevOps / Cloud'].map((cat, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background: ['#61dafb', '#6db33f', '#336791', '#ff9900'][i],
                }}
              />
              <span
                className="text-xs"
                style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(255,255,255,0.4)' }}
              >
                {cat}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
