import { motion, useReducedMotion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

// Soft fade-and-rise entrance, fired once when the block scrolls into view.
const AnimatedSection = ({ children, className = '', delay = 0, direction = 'up', distance = 28 }) => {
  const reduce = useReducedMotion()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 })

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  const hidden = { opacity: 0 }
  if (direction === 'up') hidden.y = distance
  if (direction === 'down') hidden.y = -distance
  if (direction === 'left') hidden.x = distance
  if (direction === 'right') hidden.x = -distance

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={hidden}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : hidden}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

export default AnimatedSection
