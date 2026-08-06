import { motion } from 'framer-motion'

const variants = {
  initial: { opacity: 0, y: 24, rotateX: 1.8, scale: 0.995 },
  animate: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
  exit: { opacity: 0, y: -16, rotateX: -1.2, scale: 0.998 },
}

export default function PageTransition({ children }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: '50% 10%', transformPerspective: 1400 }}
    >
      {children}
    </motion.div>
  )
}
