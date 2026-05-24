import { motion } from 'framer-motion'
import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import { FiGithub, FiExternalLink, FiServer, FiDatabase, FiCode, FiCpu } from 'react-icons/fi'
import { SiReact, SiSpringboot, SiDocker, SiPostgresql, SiArduino } from 'react-icons/si'
import { FaJava } from 'react-icons/fa'

const PROJECTS = [
  {
    id: 1,
    title: 'Smart Asset Management System',
    subtitle: 'PRODUCTION · FULL STACK',
    description: 'Production-grade full-stack Asset Management Dashboard built with React.js, Spring Boot, PostgreSQL, Docker, Render, and Vercel. Features complete CRUD operations, analytics dashboard with charts, duplicate serial validation, REST APIs, responsive design, and cloud deployment.',
    tags: ['React.js', 'Spring Boot', 'PostgreSQL', 'Docker', 'REST APIs', 'Vercel', 'Render'],
    icons: [SiReact, FaJava, SiSpringboot, SiPostgresql, SiDocker],
    github: 'https://github.com/RandomxGuyx/javafullstack-asset-manager',
    live: null,
    accent: '#00ffff',
    features: [
      'CRUD Operations',
      'Analytics Dashboard',
      'REST API Backend',
      'Docker Deployment',
      'Duplicate Validation',
      'Cloud Database',
    ],
    tag: 'FEATURED',
  },
  {
    id: 2,
    title: 'IoT Surveillance Robot',
    subtitle: 'EMBEDDED · IoT',
    description: 'IoT surveillance robot with live ESP32-CAM video streaming, autonomous navigation, and GSM-based remote alerts. Built web-based monitoring interface using REST APIs for real-time command execution.',
    tags: ['Arduino Mega', 'ESP32-CAM', 'GSM Module', 'REST APIs', 'JavaScript'],
    icons: [SiArduino, FiServer, FiCpu],
    github: null,
    live: null,
    accent: '#a855f7',
    features: [
      'Live Video Streaming',
      'Autonomous Navigation',
      'GSM Alerts',
      'Web Control Interface',
      'REST API Integration',
    ],
    tag: 'IoT',
  },
  {
    id: 3,
    title: 'Gesture Controlled Robot',
    subtitle: 'EMBEDDED · ROBOTICS',
    description: 'Gesture-controlled robot using MPU6050 gyroscope sensors and wireless RF communication. Includes JavaScript web control interface with HTTP/REST APIs for remote operation and live telemetry.',
    tags: ['Arduino', 'Embedded C', 'MPU6050', 'JavaScript', 'REST APIs'],
    icons: [SiArduino, FiCpu, FiCode],
    github: null,
    live: null,
    accent: '#ec4899',
    features: [
      'Gyroscope Control',
      'Wireless RF',
      'Web Interface',
      'Live Telemetry',
      'REST Integration',
    ],
    tag: 'ROBOTICS',
  },
]

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="glass-card relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -6 }}
      style={{ border: hovered ? `1px solid ${project.accent}50` : undefined, transition: 'border 0.3s' }}
    >
      {/* Animated top border */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
          opacity: hovered ? 1 : 0.4,
          transition: 'opacity 0.3s',
        }}
      />

      {/* Glow overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${project.accent}08, transparent 60%)`,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.4s',
        }}
      />

      <div className="p-6 relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-xs px-2 py-0.5 rounded-full font-mono"
                style={{
                  fontFamily: 'Share Tech Mono, monospace',
                  background: `${project.accent}15`,
                  color: project.accent,
                  border: `1px solid ${project.accent}30`,
                }}
              >
                {project.tag}
              </span>
            </div>
            <h3
              className="text-xl font-bold mb-1"
              style={{ fontFamily: 'Orbitron, monospace', color: 'white', fontSize: '1rem' }}
            >
              {project.title}
            </h3>
            <div
              className="text-xs tracking-[0.2em]"
              style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(255,255,255,0.3)' }}
            >
              {project.subtitle}
            </div>
          </div>

          {/* Tech icons */}
          <div className="flex gap-1.5 flex-wrap justify-end">
            {project.icons.map((Icon, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: `${project.accent}10`, border: `1px solid ${project.accent}20` }}
              >
                <Icon style={{ color: project.accent, fontSize: '0.85rem' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <p
          className="text-sm leading-relaxed mb-5"
          style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Rajdhani, sans-serif' }}
        >
          {project.description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.features.map((f, i) => (
            <span
              key={i}
              className="text-xs px-2 py-1 rounded"
              style={{
                fontFamily: 'Share Tech Mono, monospace',
                background: 'rgba(255,255,255,0.04)',
                color: 'rgba(255,255,255,0.4)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {f}
            </span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((t, i) => (
            <span
              key={i}
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                fontFamily: 'Share Tech Mono, monospace',
                background: `${project.accent}08`,
                color: `${project.accent}80`,
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-xs font-semibold transition-colors"
              style={{ color: project.accent, fontFamily: 'Share Tech Mono, monospace' }}
            >
              <FiGithub /> SOURCE CODE
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-xs font-semibold transition-colors"
              style={{ color: project.accent, fontFamily: 'Share Tech Mono, monospace' }}
            >
              <FiExternalLink /> LIVE DEMO
            </a>
          )}
          {!project.github && !project.live && (
            <span
              className="text-xs"
              style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(255,255,255,0.2)' }}
            >
              // ACADEMIC PROJECT
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <div className="section-container">
      <div className="max-w-6xl mx-auto w-full">
        <SectionTitle number="03" title="PROJECTS" subtitle="DEPLOYED SYSTEMS" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <a
            href="https://github.com/RandomxGuyx"
            target="_blank"
            rel="noreferrer"
            className="btn-cyber inline-flex items-center gap-2"
          >
            <FiGithub /> VIEW ALL ON GITHUB
          </a>
        </motion.div>
      </div>
    </div>
  )
}
