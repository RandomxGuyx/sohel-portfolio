import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { FiBriefcase, FiAward, FiBook } from 'react-icons/fi'

const EXPERIENCE = [
  {
    type: 'work',
    role: 'Java Full Stack Developer Intern',
    company: 'QSpiders – JSpiders',
    period: 'Dec 2024 – Jul 2025',
    color: '#00ffff',
    desc: [
      'Developed responsive web apps using Java, Spring Boot, JDBC, SQL, HTML5, CSS3, and JavaScript.',
      'Designed and integrated 5+ RESTful API endpoints (CRUD) using Spring Boot connected to ReactJS via Axios.',
      'Built reusable React components for dynamic UI rendering; explored Spring MVC and Spring Data.',
    ],
    tags: ['Java', 'Spring Boot', 'ReactJS', 'JDBC', 'REST APIs', 'SQL'],
  },
  {
    type: 'work',
    role: 'AWS Cloud Intern',
    company: 'Saraj Innotech Services Pvt Ltd',
    period: 'May – Jul 2025',
    color: '#ff9900',
    desc: [
      'Deployed and managed cloud applications on AWS EC2 and S3 using Linux workflows.',
      'Configured instances and storage buckets; monitored deployment pipelines for reliability.',
    ],
    tags: ['AWS EC2', 'AWS S3', 'Linux', 'Cloud Infrastructure'],
  },
  {
    type: 'work',
    role: 'Embedded Systems Intern',
    company: 'SkillDzire / APSSDC',
    period: 'Mar 2025',
    color: '#a855f7',
    desc: [
      'Built IoT applications using Arduino, ESP32, and Embedded C with hardware-software integration.',
      'Implemented UART/I2C communication protocols for real-time sensor data acquisition.',
    ],
    tags: ['Embedded C', 'Arduino', 'ESP32', 'IoT', 'UART/I2C'],
  },
]

const CERTS = [
  {
    title: 'NPTEL — Computer Architecture & Organization',
    issuer: 'IIT · National Programme on Technology Enhanced Learning',
    year: '2025',
    color: '#00ffff',
  },
  {
    title: 'AWS Cloud Technology Internship',
    issuer: 'Saraj Innotech · APSCHE Certified · ID: SRIT2025-ST-314',
    year: 'Jul 2025',
    color: '#ff9900',
  },
  {
    title: 'Embedded Systems Skill Development',
    issuer: 'APSSDC · Govt. of Andhra Pradesh · No: SDC/24-25/ES/0594',
    year: 'Mar 2025',
    color: '#a855f7',
  },
  {
    title: 'Ideathon / Hackathon Participant',
    issuer: 'IoT-Based Solution · Team Collaboration',
    year: '2024',
    color: '#ec4899',
  },
]

const EDUCATION = [
  {
    degree: 'B.Tech – Electronics & Communication Engineering',
    school: 'Viswam Engineering College, JNTUA University',
    period: '2023 – 2026',
    grade: 'CGPA: 7.13 / 10',
    color: '#00ffff',
  },
  {
    degree: 'Diploma – Electronics & Communication Engineering',
    school: 'SBTET',
    period: '2021 – 2023',
    grade: '79.56%',
    color: '#a855f7',
  },
  {
    degree: 'SSC – Information Technology & IT Entrepreneurship',
    school: 'Board of Secondary Education (BSE)',
    period: '2021',
    grade: '93%',
    color: '#ec4899',
  },
]

function TimelineItem({ item, index }) {
  return (
    <motion.div
      className="relative pl-8 pb-8"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      {/* Line */}
      <div
        className="absolute left-3 top-0 bottom-0 w-px"
        style={{ background: `linear-gradient(to bottom, ${item.color}60, transparent)` }}
      />
      {/* Dot */}
      <div
        className="absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center"
        style={{ background: `${item.color}20`, border: `1px solid ${item.color}50` }}
      >
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: item.color, boxShadow: `0 0 6px ${item.color}` }}
        />
      </div>

      <div className="glass-card p-5 ml-2">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
          <div>
            <h4
              className="font-bold text-base"
              style={{ fontFamily: 'Orbitron, monospace', color: 'white', fontSize: '0.85rem' }}
            >
              {item.role}
            </h4>
            <div className="text-sm mt-0.5" style={{ color: item.color, fontFamily: 'Rajdhani' }}>
              {item.company}
            </div>
          </div>
          <span
            className="text-xs px-2 py-1 rounded-full flex-shrink-0"
            style={{
              fontFamily: 'Share Tech Mono, monospace',
              background: `${item.color}10`,
              color: `${item.color}90`,
              border: `1px solid ${item.color}20`,
            }}
          >
            {item.period}
          </span>
        </div>
        <ul className="space-y-1.5 mb-3">
          {item.desc.map((d, i) => (
            <li key={i} className="flex items-start gap-2">
              <span style={{ color: item.color, marginTop: 6, fontSize: '0.4rem' }}>◆</span>
              <span className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Rajdhani' }}>
                {d}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((t, i) => (
            <span
              key={i}
              className="text-xs px-2 py-0.5 rounded"
              style={{
                fontFamily: 'Share Tech Mono, monospace',
                background: `${item.color}08`,
                color: `${item.color}70`,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <div className="section-container">
      <div className="max-w-6xl mx-auto w-full">
        <SectionTitle number="04" title="EXPERIENCE" subtitle="MISSION LOG" />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Experience */}
          <div>
            <div
              className="flex items-center gap-2 mb-6"
            >
              <FiBriefcase style={{ color: '#00ffff' }} />
              <span
                className="text-xs tracking-[0.3em] font-mono"
                style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(0,255,255,0.7)' }}
              >
                INTERNSHIPS
              </span>
            </div>
            {EXPERIENCE.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} />
            ))}
          </div>

          {/* Right: Certs + Education */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <FiAward style={{ color: '#a855f7' }} />
              <span
                className="text-xs tracking-[0.3em] font-mono"
                style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(168,85,247,0.7)' }}
              >
                CERTIFICATIONS
              </span>
            </div>
            <div className="space-y-3 mb-10">
              {CERTS.map((c, i) => (
                <motion.div
                  key={i}
                  className="glass-card p-4 flex items-start gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: `${c.color}15`, border: `1px solid ${c.color}30` }}
                  >
                    <FiAward style={{ color: c.color, fontSize: '0.85rem' }} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold mb-0.5" style={{ color: 'rgba(255,255,255,0.85)' }}>
                      {c.title}
                    </div>
                    <div
                      className="text-xs"
                      style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(255,255,255,0.35)' }}
                    >
                      {c.issuer}
                    </div>
                  </div>
                  <span
                    className="text-xs flex-shrink-0"
                    style={{ fontFamily: 'Share Tech Mono, monospace', color: c.color, opacity: 0.7 }}
                  >
                    {c.year}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-2 mb-6">
              <FiBook style={{ color: '#ec4899' }} />
              <span
                className="text-xs tracking-[0.3em] font-mono"
                style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(236,72,153,0.7)' }}
              >
                EDUCATION
              </span>
            </div>
            <div className="space-y-3">
              {EDUCATION.map((e, i) => (
                <motion.div
                  key={i}
                  className="glass-card p-4"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 + 0.3 }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div
                        className="text-xs font-semibold mb-1"
                        style={{ fontFamily: 'Orbitron, monospace', color: e.color, fontSize: '0.7rem' }}
                      >
                        {e.degree}
                      </div>
                      <div className="text-xs mb-1" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Rajdhani' }}>
                        {e.school}
                      </div>
                      <div
                        className="text-xs"
                        style={{ fontFamily: 'Share Tech Mono, monospace', color: 'rgba(255,255,255,0.3)' }}
                      >
                        {e.period}
                      </div>
                    </div>
                    <span
                      className="text-xs px-2 py-1 rounded-full flex-shrink-0"
                      style={{
                        fontFamily: 'Share Tech Mono, monospace',
                        background: `${e.color}10`,
                        color: e.color,
                      }}
                    >
                      {e.grade}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
