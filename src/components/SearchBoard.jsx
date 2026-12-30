import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, CalendarClock, MapPin, Search } from 'lucide-react'
import SplitFlap from './SplitFlap'
import { useLang } from '../i18n/Lang'
import { useBooking } from '../context/Booking'
import { LOCATIONS } from '../data/site'
import { TIMES, rentalDays, toISO, validateSearch } from '../lib/pricing'

// Pickup/return search styled like an airport information board
export default function SearchBoard({ stay = false }) {
  const { L } = useLang()
  const { search, setSearch } = useBooking()
  const navigate = useNavigate()
  const [error, setError] = useState(null)
  const today = toISO(new Date())
  const days = rentalDays(search)

  const set = (k) => (e) => {
    setError(null)
    setSearch({ ...search, [k]: e.target.value })
  }

  const submit = (e) => {
    e.preventDefault()
    const err = validateSearch(search)
    setError(err)
    if (!err && !stay) navigate('/fleet')
  }

  const errors = {
    invalid: L('Bitte Datum und Uhrzeit prüfen.', 'Please check the date and time.'),
    past: L('Die Abholung liegt in der Vergangenheit.', 'The pickup time is in the past.'),
    order: L('Die Rückgabe muss nach der Abholung liegen.', 'The return must be after the pickup.'),
  }

  const Col = ({ title, loc, date, time }) => (
    <fieldset className="min-w-0">
      <legend className="mb-3 flex items-center gap-2 font-display text-lg font-semibold text-sign-500">
        <CalendarClock size={18} /> {title}
      </legend>
      <label className="mb-3 block">
        <span className="mb-1 flex items-center gap-1.5 text-sm text-asphalt-200"><MapPin size={14} /> {L('Ort', 'Location')}</span>
        <select className="board-field" value={search[loc]} onChange={set(loc)}>
          {LOCATIONS.map((l) => <option key={l.id} value={l.id}>{L(l.de, l.en)}</option>)}
        </select>
      </label>
      <div className="grid grid-cols-[1fr_110px] gap-3">
        <label className="block">
          <span className="mb-1 block text-sm text-asphalt-200">{L('Datum', 'Date')}</span>
          <input type="date" className="board-field" min={today} value={search[date]} onChange={set(date)} required />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-asphalt-200">{L('Uhrzeit', 'Time')}</span>
          <select className="board-field" value={search[time]} onChange={set(time)}>
            {TIMES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
    </fieldset>
  )

  return (
    <form onSubmit={submit} className="rounded-2xl border border-asphalt-600 bg-asphalt-900/95 p-5 shadow-2xl backdrop-blur md:p-7" aria-label={L('Mietwagen suchen', 'Search cars')}>
      <div className="grid gap-7 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
        <Col title={L('Abholung', 'Pickup')} loc="pickupLoc" date="pickupDate" time="pickupTime" />
        <Col title={L('Rückgabe', 'Return')} loc="returnLoc" date="returnDate" time="returnTime" />
        <div className="flex flex-col gap-4 lg:min-w-[250px]">
          {days > 0 && <SplitFlap value={days} label={days === 1 ? L('Tag', 'day') : L('Tage', 'days')} />}
          <button type="submit" className="btn-sign w-full">
            <Search size={19} /> {L('Verfügbare Fahrzeuge suchen', 'Search available cars')}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 flex items-center gap-2 text-sm font-medium text-sign-400"
            role="alert"
          >
            <AlertCircle size={17} /> {errors[error]}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  )
}
