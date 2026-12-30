import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, RotateCcw, SearchX, SlidersHorizontal } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SearchBoard from '../components/SearchBoard'
import CarCard from '../components/CarCard'
import { useLang } from '../i18n/Lang'
import { useBooking } from '../context/Booking'
import useSEO from '../lib/useSEO'
import { CATEGORIES, FLEET } from '../data/site'

export default function Fleet() {
  const { L } = useLang()
  const { favs } = useBooking()
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'all'
  const onlyFav = params.get('fav') === '1'
  const [trans, setTrans] = useState('all')
  const [seats, setSeats] = useState(0)
  const [maxPrice, setMaxPrice] = useState(400)
  const [sort, setSort] = useState('price-asc')
  const [mobileOpen, setMobileOpen] = useState(false)

  useSEO(L('Fahrzeugflotte & Preise – AARWE Carentel', 'Fleet and prices – AARWE Carentel'), L('Economy, Limousine, SUV, Luxus und Premium mieten am Flughafen München. Tagespreise in Euro.', 'Rent economy, sedan, SUV, luxury and premium cars at Munich Airport. Daily prices in euros.'))

  const setParam = (k, v) => {
    const p = new URLSearchParams(params)
    if (v && v !== 'all') p.set(k, v)
    else p.delete(k)
    setParams(p, { replace: true })
  }
  const reset = () => { setParams({}, { replace: true }); setTrans('all'); setSeats(0); setMaxPrice(400); setSort('price-asc') }

  const list = useMemo(() => {
    const l = FLEET.filter((c) =>
      (category === 'all' || c.category === category) &&
      (trans === 'all' || c.trans === trans) &&
      c.seats >= seats && c.price <= maxPrice &&
      (!onlyFav || favs.includes(c.id)))
    const by = { 'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price, name: (a, b) => a.name.localeCompare(b.name) }
    return l.sort(by[sort])
  }, [category, trans, seats, maxPrice, sort, onlyFav, favs])

  const Chip = ({ id, label }) => (
    <button onClick={() => setParam('category', id)} aria-pressed={category === id} className={`relative rounded-full px-4 py-2 text-[15px] font-semibold transition-colors ${category === id ? 'text-asphalt-900' : 'text-asphalt-600 hover:text-asphalt-900'}`}>
      {category === id && <motion.span layoutId="cat-chip" className="absolute inset-0 rounded-full bg-sign-500" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
      <span className="relative">{label}</span>
    </button>
  )

  const filters = (
    <div className="space-y-6">
      <label className="block">
        <span className="mb-1.5 block font-semibold">{L('Getriebe', 'Transmission')}</span>
        <select className="field" value={trans} onChange={(e) => setTrans(e.target.value)}>
          <option value="all">{L('Alle', 'All')}</option>
          <option value="auto">{L('Automatik', 'Automatic')}</option>
          <option value="manual">{L('Schaltgetriebe', 'Manual')}</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block font-semibold">{L('Mindestanzahl Sitze', 'Minimum seats')}</span>
        <select className="field" value={seats} onChange={(e) => setSeats(Number(e.target.value))}>
          <option value={0}>{L('Egal', 'Any')}</option>
          <option value={4}>4+</option>
          <option value={5}>5+</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 flex justify-between font-semibold"><span>{L('Max. Preis pro Tag', 'Max price per day')}</span><span>{maxPrice} €</span></span>
        <input type="range" min={30} max={400} step={10} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-bav-500" />
      </label>
      <label className="block">
        <span className="mb-1.5 block font-semibold">{L('Sortieren', 'Sort by')}</span>
        <select className="field" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="price-asc">{L('Preis aufsteigend', 'Price, low to high')}</option>
          <option value="price-desc">{L('Preis absteigend', 'Price, high to low')}</option>
          <option value="name">{L('Name', 'Name')}</option>
        </select>
      </label>
      <button onClick={() => setParam('fav', onlyFav ? null : '1')} aria-pressed={onlyFav} className={`flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-3 font-semibold transition ${onlyFav ? 'border-red-500 bg-red-50 text-red-600' : 'border-line bg-white'}`}>
        <Heart size={18} className={onlyFav ? 'fill-red-500' : ''} /> {L('Nur gemerkte', 'Saved only')} ({favs.length})
      </button>
      <button onClick={reset} className="flex w-full items-center justify-center gap-2 text-bav-600 hover:underline"><RotateCcw size={16} /> {L('Filter zurücksetzen', 'Reset filters')}</button>
    </div>
  )

  return (
    <>
      <PageHeader title={L('Unsere Fahrzeugflotte', 'Our fleet')} text={L('Wählen Sie Zeitraum und Fahrzeugklasse.', 'Choose your dates and vehicle class.')}>
        <SearchBoard stay />
      </PageHeader>

      <section className="on-light mx-auto max-w-7xl px-5 py-12">
        <div className="flex flex-wrap items-center gap-1 border-b border-line pb-4" role="group" aria-label={L('Fahrzeugklasse', 'Vehicle class')}>
          <Chip id="all" label={L('Alle', 'All')} />
          {CATEGORIES.map((c) => <Chip key={c.id} id={c.id} label={L(c.de, c.en)} />)}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside>
            <button onClick={() => setMobileOpen((v) => !v)} className="btn-line mb-4 w-full lg:hidden"><SlidersHorizontal size={18} /> {L('Filter', 'Filters')}</button>
            <div className={`${mobileOpen ? 'block' : 'hidden'} rounded-xl border border-line bg-white p-5 lg:block`}>{filters}</div>
          </aside>

          <div>
            <p className="mb-5 text-asphalt-600" aria-live="polite">{list.length} {L(list.length === 1 ? 'Fahrzeug' : 'Fahrzeuge', list.length === 1 ? 'car' : 'cars')}</p>
            <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">{list.map((c) => <CarCard key={c.id} car={c} />)}</AnimatePresence>
            </motion.div>
            {list.length === 0 && (
              <div className="rounded-xl border border-dashed border-asphalt-400 bg-white p-12 text-center">
                <SearchX size={40} className="mx-auto text-asphalt-400" />
                <h2 className="mt-4 text-3xl font-semibold">{L('Keine Fahrzeuge gefunden', 'No cars found')}</h2>
                <p className="mt-2 text-asphalt-600">{L('Lockern Sie die Filter, um mehr Fahrzeuge zu sehen.', 'Relax the filters to see more cars.')}</p>
                <button onClick={reset} className="btn-dark mt-6">{L('Filter zurücksetzen', 'Reset filters')}</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
