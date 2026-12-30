import { AnimatePresence, motion } from 'framer-motion'

// Airport split-flap display: every character flips when it changes
function Slot({ ch }) {
  return (
    <span className="relative inline-flex h-14 w-9 items-center justify-center overflow-hidden rounded bg-asphalt-700 font-display text-4xl font-bold text-sign-500 shadow-inner [perspective:300px]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={ch}
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 90, opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="block"
          style={{ transformOrigin: 'center' }}
        >
          {ch}
        </motion.span>
      </AnimatePresence>
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-asphalt-950/70" />
    </span>
  )
}

export default function SplitFlap({ value, label }) {
  const chars = String(value).padStart(2, ' ').split('')
  return (
    <div className="flex items-center gap-3" role="status" aria-label={`${value} ${label}`}>
      <div className="flex gap-1" aria-hidden>
        {chars.map((c, i) => (
          <Slot key={i} ch={c === ' ' ? '\u00A0' : c} />
        ))}
      </div>
      <span className="font-display text-lg font-semibold text-white">{label}</span>
    </div>
  )
}
