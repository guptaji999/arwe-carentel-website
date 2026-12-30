import { motion } from 'framer-motion'

export default function PageHeader({ title, text, children }) {
  return (
    <section className="bg-asphalt-900 pb-12 pt-32 text-white">
      <div className="mx-auto max-w-7xl px-5">
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-5xl font-bold md:text-6xl">{title}</motion.h1>
        {text && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-3 max-w-2xl text-xl text-asphalt-200">{text}</motion.p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}
