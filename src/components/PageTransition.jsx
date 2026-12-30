import { motion } from 'framer-motion'

// Simple fade-in only. No exit animation and no "wait" mode, so page changes feel instant.
export default function PageTransition({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      {children}
    </motion.main>
  )
}
