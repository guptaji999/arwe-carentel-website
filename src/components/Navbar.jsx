import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, X } from 'lucide-react'
import { useLang } from '../i18n/Lang'
import { useBooking } from '../context/Booking'
import { SITE } from '../data/site'

export function Brand() {
  return (
    <span className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sign-500">
        <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden>
          <path d="M16 46 L32 14 L48 46 M22 36 H42" fill="none" stroke="#14171C" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </span>
      <span className="font-display text-2xl font-bold leading-none text-white">{SITE.brand}</span>
    </span>
  )
}

export default function Navbar() {
  const { lang, setLang, L } = useLang()
  const { favs } = useBooking()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 20)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const links = [
    ['/', L('Startseite', 'Home')],
    ['/fleet', L('Fahrzeugflotte', 'Fleet')],
    ['/about', L('Über uns', 'About')],
    ['/contact', L('Kontakt', 'Contact')],
  ]

  const LangSwitch = () => (
    <div className="relative flex rounded-lg bg-asphalt-700 p-1 text-sm font-semibold" role="group" aria-label="Language">
      {['de', 'en'].map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`relative z-10 px-3 py-1 uppercase transition-colors ${lang === l ? 'text-asphalt-900' : 'text-asphalt-200'}`}>
          {lang === l && <motion.span layoutId="lang-pill" className="absolute inset-0 -z-10 rounded-md bg-sign-500" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
          {l}
        </button>
      ))}
    </div>
  )

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-asphalt-900 shadow-lg' : 'bg-asphalt-900/75 backdrop-blur-md'}`}>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5">
        <Link to="/" onClick={() => setOpen(false)} aria-label={`${SITE.brand} – ${L('Startseite', 'Home')}`}><Brand /></Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => `relative py-2 text-[17px] font-medium transition-colors ${isActive ? 'text-sign-500' : 'text-white/80 hover:text-white'}`}>
              {({ isActive }) => (
                <>
                  {label}
                  {isActive && <motion.span layoutId="nav-line" className="absolute -bottom-0.5 left-0 right-0 h-[3px] rounded bg-sign-500" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link to="/fleet?fav=1" className="relative rounded-lg p-2 text-white/80 hover:text-white" aria-label={L('Gemerkte Fahrzeuge', 'Saved cars')}>
            <Heart size={21} />
            {favs.length > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-sign-500 text-xs font-bold text-asphalt-900">{favs.length}</span>}
          </Link>
          <LangSwitch />
          <Link to="/fleet" className="btn-sign !py-2.5">{L('Jetzt buchen', 'Book now')}</Link>
        </div>

        <button className="rounded-lg p-2 text-white lg:hidden" onClick={() => setOpen((v) => !v)} aria-label={open ? L('Menü schließen', 'Close menu') : L('Menü öffnen', 'Open menu')} aria-expanded={open}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden border-t border-asphalt-700 bg-asphalt-900 lg:hidden">
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map(([to, label]) => (
                <NavLink key={to} to={to} end onClick={() => setOpen(false)} className={({ isActive }) => `rounded-lg px-4 py-3 text-xl font-medium ${isActive ? 'bg-sign-500 text-asphalt-900' : 'text-white'}`}>{label}</NavLink>
              ))}
              <Link to="/fleet?fav=1" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-lg px-4 py-3 text-xl text-white"><Heart size={20} /> {L('Gemerkt', 'Saved')} ({favs.length})</Link>
              <div className="mt-3 flex items-center justify-between px-4"><LangSwitch /><Link to="/fleet" onClick={() => setOpen(false)} className="btn-sign">{L('Jetzt buchen', 'Book now')}</Link></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
