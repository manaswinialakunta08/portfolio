import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/** Subtle ambient lavender-pink radial halo that tracks desktop cursor movement. */
export function CursorGlow() {
  const prefersReducedMotion = useReducedMotion()
  const [coords, setCoords] = useState({ x: -300, y: -300 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) return

    const onMove = (e) => {
      setCoords({ x: e.clientX, y: e.clientY })
      if (!visible) setVisible(true)
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [prefersReducedMotion, visible])

  if (prefersReducedMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      animate={{
        x: coords.x - 190,
        y: coords.y - 190,
        opacity: visible ? 1 : 0,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 28, mass: 0.45 }}
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[380px] w-[380px] rounded-full md:block"
      style={{
        background:
          'radial-gradient(circle, rgba(244, 114, 182, 0.12) 0%, rgba(167, 139, 250, 0.1) 42%, transparent 72%)',
      }}
    />
  )
}
