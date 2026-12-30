import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Cog, Heart, Luggage, Users } from 'lucide-react'
import Img from './Img'
import { useLang } from '../i18n/Lang'
import { useBooking } from '../context/Booking'
import { CATEGORIES } from '../data/site'
import { rentalDays } from '../lib/pricing'

export default function CarCard({ car }) {
  const { L, money } = useLang()
  const { favs, toggleFav, search } = useBooking()
  const fav = favs.includes(car.id)
  const days = rentalDays(search)
  const cat = CATEGORIES.find((c) => c.id === car.category)

  return (
    <motion.article layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35 }} className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white">
      <Link to={`/cars/${car.id}`} className="relative block overflow-hidden" aria-label={car.name}>
        <Img src={car.image} alt={car.name} className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-md bg-asphalt-900 px-3 py-1 text-sm font-semibold text-white">{L(cat.de, cat.en)}</span>
      </Link>
      <button onClick={() => toggleFav(car.id)} aria-pressed={fav} aria-label={fav ? L('Von Merkliste entfernen', 'Remove from saved') : L('Merken', 'Save')} className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow transition-transform active:scale-90">
        <motion.span key={String(fav)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }}>
          <Heart size={19} className={fav ? 'fill-red-500 text-red-500' : 'text-asphalt-700'} />
        </motion.span>
      </button>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl font-semibold">{car.name}</h3>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] text-asphalt-600">
          <li className="flex items-center gap-1.5"><Users size={16} /> {car.seats}</li>
          <li className="flex items-center gap-1.5"><Luggage size={16} /> {car.bags}</li>
          <li className="flex items-center gap-1.5"><Cog size={16} /> {car.trans === 'auto' ? L('Automatik', 'Automatic') : L('Schaltgetriebe', 'Manual')}</li>
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p>
            <span className="text-sm text-asphalt-600">{L('ab', 'from')} </span>
            <span className="font-display text-3xl font-bold">{money(car.price)}</span>
            <span className="text-sm text-asphalt-600"> / {L('Tag', 'day')}</span>
            {days > 1 && <span className="mt-0.5 block text-sm text-asphalt-600">{L(`${days} Tage: `, `${days} days: `)}<strong className="text-asphalt-900">{money(car.price * days)}</strong></span>}
          </p>
          <Link to={`/cars/${car.id}`} className="btn-dark !px-5 !py-2.5">{L('Details', 'Details')}</Link>
        </div>
      </div>
    </motion.article>
  )
}
