import { useEffect, useRef } from 'react'

export default function Cursor() {
  const cursorRef = useRef(null)
  const trailRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const trail = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top = `${e.clientY}px`
      }
    }

    const animate = () => {
      trail.current.x += (pos.current.x - trail.current.x) * 0.12
      trail.current.y += (pos.current.y - trail.current.y) * 0.12
      if (trailRef.current) {
        trailRef.current.style.left = `${trail.current.x}px`
        trailRef.current.style.top = `${trail.current.y}px`
      }
      requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', move)
    animate()

    const links = document.querySelectorAll('a, button, [role="button"]')
    const grow = () => cursorRef.current?.style.setProperty('transform', 'translate(-50%, -50%) scale(2)')
    const shrink = () => cursorRef.current?.style.setProperty('transform', 'translate(-50%, -50%) scale(1)')
    links.forEach((el) => { el.addEventListener('mouseenter', grow); el.addEventListener('mouseleave', shrink) })

    return () => {
      document.removeEventListener('mousemove', move)
      links.forEach((el) => { el.removeEventListener('mouseenter', grow); el.removeEventListener('mouseleave', shrink) })
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="cursor"
        style={{ boxShadow: '0 0 10px rgba(0,255,255,0.6)', transition: 'transform 0.2s ease, border-color 0.2s' }}
      />
      <div
        ref={trailRef}
        className="cursor-trail"
        style={{ boxShadow: '0 0 6px rgba(0,255,255,0.4)' }}
      />
    </>
  )
}
