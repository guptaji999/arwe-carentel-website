import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarPlus, Inbox, Trash2 } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { locName } from '../components/PriceSummary'
import { useLang } from '../i18n/Lang'
import { useBooking } from '../context/Booking'
import useSEO from '../lib/useSEO'
import { SITE } from '../data/site'
import { combine } from '../lib/pricing'
import { downloadIcs } from '../lib/ics'

// Requests are stored only in this browser (no account needed)
export default function Requests() {
  const { L, money, fmtDate } = useLang()
  const { requests, removeRequest } = useBooking()
  useSEO(L('Meine Anfragen – ARWE Carrental', 'My requests – ARWE Carrental'), '')
  const f = (d, t) => fmtDate(combine(d, t), { dateStyle: 'medium', timeStyle: 'short' })
  return (
    <>
      <PageHeader title={L('Meine Anfragen', 'My requests')} text={L('Ihre zuletzt gesendeten Buchungsanfragen. Sie sind nur auf diesem Gerät gespeichert.', 'Your most recent booking requests. They are stored only on this device.')} />
      <section className="on-light mx-auto max-w-4xl px-5 py-14">
        {requests.length === 0 ? (
          <div className="rounded-xl border border-dashed border-asphalt-400 bg-white p-12 text-center">
            <Inbox size={40} className="mx-auto text-asphalt-400" />
            <h2 className="mt-4 text-3xl font-semibold">{L('Noch keine Anfragen', 'No requests yet')}</h2>
            <Link to="/fleet" className="btn-sign mt-6">{L('Fahrzeug auswählen', 'Choose a car')}</Link>
          </div>
        ) : (
          <ul className="space-y-4">
            <AnimatePresence>
              {requests.map((r) => (
                <motion.li key={r.reference} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -40 }} className="rounded-xl border border-line bg-white p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><p className="font-display text-2xl font-bold">{r.carName}</p><p className="text-asphalt-600">{L('Referenz', 'Reference')} {r.reference}</p></div>
                    <p className="font-display text-3xl font-bold">{money(r.total)}</p>
                  </div>
                  <p className="mt-3 text-asphalt-600">{f(r.pickupDate, r.pickupTime)} – {f(r.returnDate, r.returnTime)} ({r.days} {r.days === 1 ? L('Tag', 'day') : L('Tage', 'days')})</p>
                  <div className="mt-4 flex gap-3">
                    <button className="btn-line !py-2" onClick={() => downloadIcs({ reference: r.reference, carName: r.carName, locationName: locName(r.pickupLoc, (de) => de), pickupDate: r.pickupDate, pickupTime: r.pickupTime, returnDate: r.returnDate, returnTime: r.returnTime, brand: SITE.brand, address: `${SITE.street}, ${SITE.city}` })}><CalendarPlus size={17} /> {L('Kalender', 'Calendar')}</button>
                    <button className="btn-line !py-2 hover:!bg-red-600" onClick={() => removeRequest(r.reference)}><Trash2 size={17} /> {L('Entfernen', 'Remove')}</button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </section>
    </>
  )
}
