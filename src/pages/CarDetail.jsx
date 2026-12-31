import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, ArrowLeft, Check, Cog, Heart, Luggage, Users } from 'lucide-react'
import Img from '../components/Img'
import SearchBoard from '../components/SearchBoard'
import PriceSummary from '../components/PriceSummary'
import NotFound from './NotFound'
import { useLang } from '../i18n/Lang'
import { useBooking } from '../context/Booking'
import useSEO from '../lib/useSEO'
import { CATEGORIES, EXTRAS, FLEET } from '../data/site'
import { validateSearch } from '../lib/pricing'

export default function CarDetail() {
  const { id } = useParams()
  const car = FLEET.find((c) => c.id === id)
  const { L, money } = useLang()
  const { search, extras, toggleExtra, setExtras, carId, setCarId, favs, toggleFav } = useBooking()
  const navigate = useNavigate()
  const [editDates, setEditDates] = useState(false)
  const [error, setError] = useState(null)

  useSEO(car ? `${car.name} mieten – ARWE Carrental` : 'ARWE Carrental', car ? L(`${car.name} am Flughafen München mieten, ab ${car.price} € pro Tag inkl. MwSt.`, `Rent the ${car.name} at Munich Airport from €${car.price} per day incl. VAT.`) : '')

  useEffect(() => {
    if (car && carId !== car.id) { setCarId(car.id); setExtras([]) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [car?.id])

  if (!car) return <NotFound />
  const cat = CATEGORIES.find((c) => c.id === car.category)
  const fav = favs.includes(car.id)
  const included = [
    L('Haftpflichtversicherung', 'Liability insurance'),
    L('Unbegrenzte Kilometer in Deutschland', 'Unlimited kilometres in Germany'),
    L('19 % MwSt.', '19% VAT'),
    L('Übergabe am Terminal', 'Handover at the terminal'),
  ]

  const next = () => {
    const err = validateSearch(search)
    setError(err)
    if (!err) { setCarId(car.id); navigate('/booking') }
  }
  const errText = { invalid: L('Bitte Datum und Uhrzeit prüfen.', 'Please check date and time.'), past: L('Die Abholung liegt in der Vergangenheit.', 'The pickup is in the past.'), order: L('Die Rückgabe muss nach der Abholung liegen.', 'The return must be after the pickup.') }

  return (
    <div className="on-light bg-white pb-20 pt-28">
      <div className="mx-auto max-w-7xl px-5">
        <Link to="/fleet" className="inline-flex items-center gap-2 font-semibold text-bav-600 hover:underline"><ArrowLeft size={18} /> {L('Zurück zur Flotte', 'Back to fleet')}</Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_400px]">
          <div>
            <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="relative overflow-hidden rounded-2xl">
              <Img src={car.image.replace('w=800', 'w=1200')} alt={car.name} className="aspect-[16/10] w-full object-cover" />
              <span className="absolute left-4 top-4 rounded-md bg-asphalt-900 px-3 py-1 text-sm font-semibold text-white">{L(cat.de, cat.en)}</span>
            </motion.div>

            <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-5xl font-bold">{car.name}</h1>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {[[Users, `${car.seats} ${L('Sitze', 'seats')}`], [Luggage, `${car.bags} ${L('Koffer', 'bags')}`], [Cog, car.trans === 'auto' ? L('Automatik', 'Automatic') : L('Schaltgetriebe', 'Manual')]].map(([Icon, t]) => (
                    <li key={t} className="flex items-center gap-2 rounded-lg bg-snow px-4 py-2 font-medium"><Icon size={18} /> {t}</li>
                  ))}
                </ul>
              </div>
              <button onClick={() => toggleFav(car.id)} aria-pressed={fav} className="btn-line !py-2.5"><Heart size={18} className={fav ? 'fill-red-500 text-red-500' : ''} /> {fav ? L('Gemerkt', 'Saved') : L('Merken', 'Save')}</button>
            </div>

            <h2 className="mt-10 text-3xl font-semibold">{L('Im Preis enthalten', 'Included in the price')}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {included.map((i) => <li key={i} className="flex items-center gap-3"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-sign-500"><Check size={16} /></span>{i}</li>)}
            </ul>

            <h2 className="mt-10 text-3xl font-semibold">{L('Extras hinzubuchen', 'Add extras')}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {EXTRAS.map((e) => {
                const on = extras.includes(e.id)
                return (
                  <label key={e.id} className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border-2 p-4 transition-colors ${on ? 'border-bav-500 bg-bav-100' : 'border-line hover:border-asphalt-400'}`}>
                    <span className="flex items-center gap-3">
                      <input type="checkbox" checked={on} onChange={() => toggleExtra(e.id)} className="h-5 w-5 accent-bav-500" />
                      <span className="font-medium">{L(e.de, e.en)}</span>
                    </span>
                    <span className="text-asphalt-600">+{money(e.perDay)} / {L('Tag', 'day')}</span>
                  </label>
                )
              })}
            </div>
          </div>

          <aside>
            <div className="sticky top-24 rounded-2xl border border-line bg-white p-6 shadow-xl">
              <p className="text-asphalt-600">{L('ab', 'from')} <span className="font-display text-4xl font-bold text-asphalt-900">{money(car.price)}</span> / {L('Tag', 'day')}</p>
              <div className="mt-5"><PriceSummary car={car} search={search} extraIds={extras} /></div>
              <button onClick={() => setEditDates((v) => !v)} className="mt-4 text-sm font-semibold text-bav-600 hover:underline">{editDates ? L('Schließen', 'Close') : L('Zeitraum ändern', 'Change dates')}</button>
              <AnimatePresence>{editDates && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mt-3 overflow-hidden"><SearchBoard stay /></motion.div>}</AnimatePresence>
              {error && <p role="alert" className="mt-4 flex items-center gap-2 text-sm font-medium text-red-600"><AlertCircle size={16} /> {errText[error]}</p>}
              <button onClick={next} className="btn-sign mt-5 w-full !py-4 text-lg">{L('Zur Buchungsanfrage', 'Continue to booking request')}</button>
              <p className="mt-3 text-center text-sm text-asphalt-600">{L('Noch keine Zahlung. Wir bestätigen die Verfügbarkeit per E-Mail.', 'No payment yet. We confirm availability by email.')}</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
