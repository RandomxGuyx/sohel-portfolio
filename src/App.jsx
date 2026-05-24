import { useState, useEffect, Component, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import LoadingScreen from './components/LoadingScreen'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

// Error boundary for the 3D scene
class SceneErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { hasError: false } }
  static getDerivedStateFromError() { return { hasError: true } }
  render() {
    if (this.state.hasError) {
      // Fallback: just a dark gradient background
      return (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 0,
            background: 'radial-gradient(ellipse at 50% 50%, #0d0520 0%, #050816 60%)',
          }}
        />
      )
    }
    return this.props.children
  }
}

// Lazy load the 3D scene
import Scene from './components/Scene'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (loading) return
    const sections = document.querySelectorAll('[data-section]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.dataset.section)
        })
      },
      { threshold: 0.35 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [loading])

  return (
    <>
      <Cursor />
      <div className="scan-lines" />
      <AnimatePresence>{loading && <LoadingScreen key="loader" />}</AnimatePresence>

      {!loading && (
        <>
          {/* Fixed 3D background scene — wrapped in error boundary */}
          <div className="fixed inset-0 z-0">
            <SceneErrorBoundary>
              <Suspense fallback={
                <div style={{ position: 'fixed', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, #111827 0%, #020308 62%)' }} />
              }>
                <Scene />
              </Suspense>
            </SceneErrorBoundary>
          </div>
          <div className="background-dimmer" />

          <Navbar activeSection={activeSection} />

          <main className="relative z-10">
            <section data-section="hero" id="hero"><Hero /></section>
            <section data-section="about" id="about"><About /></section>
            <section data-section="skills" id="skills"><Skills /></section>
            <section data-section="projects" id="projects"><Projects /></section>
            <section data-section="experience" id="experience"><Experience /></section>
            <section data-section="contact" id="contact"><Contact /></section>
          </main>
        </>
      )}
    </>
  )
}
