import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, Check, CalendarPlus, CheckCircle2, Loader2, Printer, Send } from 'lucide-react'
import Img from '../components/Img'
import PriceSummary, { locName } from '../components/PriceSummary'
import { useLang } from '../i18n/Lang'
import { useBooking } from '../context/Booking'
import useSEO from '../lib/useSEO'
import { SITE, EXTRAS, FLEET } from '../data/site'
import { makeReference, priceOf, rentalDays, validateSearch } from '../lib/pricing'
import { downloadIcs } from '../lib/ics'

const empty = { first: '', last: '', email: '', phone: '', flight: '', notes: '', age: false, terms: false }

export default function Booking() {
  const { L, money } = useLang()
  const { carId, search, extras, addRequest, setExtras, toggleExtra } = useBooking()
  const car = FLEET.find((c) => c.id === carId)
  const [step, setStep] = useState(0)
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [done, setDone] = useState(null)
  useSEO(L('Buchungsanfrage – ARWE Carrental', 'Booking request – ARWE Carrental'), '')

  if (!car && !done) return <Navigate to="/fleet" replace />
  const dateErr = validateSearch(search)

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const steps = [L('Fahrzeug und Extras', 'Car and extras'), L('Ihre Daten', 'Your details'), L('Prüfen und senden', 'Review and send')]

  const check = (s) => {
    const e = {}
    if (s === 0 && dateErr) e.dates = true
    if (s === 1) {
      if (!f.first.trim()) e.first = true
      if (!f.last.trim()) e.last = true
      if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = true
      if (!/^[0-9+()\s-]{7,20}$/.test(f.phone)) e.phone = true
    }
    if (s === 2) {
      if (!f.age) e.age = true
      if (!f.terms) e.terms = true
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }
  const go = (n) => { if (n < step || check(step)) { setStep(n); window.scrollTo({ top: 0, behavior: 'smooth' }) } }

  const submit = async () => {
    if (!check(2)) return
    setStatus('sending')
    const days = rentalDays(search)
    const p = priceOf(car, extras, days)
    const reference = makeReference()
    const record = {
      reference, carId: car.id, carName: car.name, ...search, extras, days, total: p.total,
      name: `${f.first} ${f.last}`, email: f.email, created: new Date().toISOString(),
    }
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Buchungsanfrage ${reference}: ${car.name}`,
          _template: 'table',
          _captcha: 'false',
          Referenz: reference,
          Fahrzeug: car.name,
          Abholung: `${search.pickupDate} ${search.pickupTime} – ${locName(search.pickupLoc, (de) => de)}`,
          Rückgabe: `${search.returnDate} ${search.returnTime} – ${locName(search.returnLoc, (de) => de)}`,
          Tage: days,
          Extras: p.extras.map((e) => e.de).join(', ') || 'keine',
          'Gesamtpreis inkl. MwSt.': `${p.total.toFixed(2)} EUR`,
          Name: `${f.first} ${f.last}`,
          'E-Mail': f.email,
          Telefon: f.phone,
          Flugnummer: f.flight || '-',
          Anmerkungen: f.notes || '-',
        }),
      })
      if (!res.ok) throw new Error('failed')
      addRequest(record)
      setDone(record)
      setExtras([])
    } catch {
      setStatus('error')
      return
    }
    setStatus('idle')
  }

  /* ───────── success ───────── */
  if (done) {
    const dcar = FLEET.find((c) => c.id === done.carId)
    return (
      <div className="on-light bg-snow pb-24 pt-32">
        <div className="mx-auto max-w-2xl px-5">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }} className="rounded-2xl bg-white p-8 text-center shadow-xl">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 300 }} className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sign-500"><Check size={44} strokeWidth={3} /></motion.span>
            <h1 className="mt-6 text-4xl font-bold">{L('Anfrage gesendet', 'Request sent')}</h1>
            <p className="mt-3 text-lg text-asphalt-600">{L('Wir prüfen die Verfügbarkeit und bestätigen Ihre Buchung per E-Mail an', 'We will check availability and confirm your booking by email to')} <strong className="text-asphalt-900">{done.email}</strong>.</p>
            <div className="mx-auto mt-6 inline-block rounded-lg bg-asphalt-900 px-6 py-3"><span className="text-sm text-asphalt-200">{L('Referenznummer', 'Reference')}</span><p className="font-display text-3xl font-bold tracking-wider text-sign-500">{done.reference}</p></div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 no-print">
              <button className="btn-dark" onClick={() => downloadIcs({ reference: done.reference, carName: done.carName, locationName: locName(done.pickupLoc, (de) => de), pickupDate: done.pickupDate, pickupTime: done.pickupTime, returnDate: done.returnDate, returnTime: done.returnTime, brand: SITE.brand, address: `${SITE.street}, ${SITE.city}` })}><CalendarPlus size={18} /> {L('In den Kalender', 'Add to calendar')}</button>
              <button className="btn-line" onClick={() => window.print()}><Printer size={18} /> {L('Drucken', 'Print')}</button>
            </div>
            <p className="mt-6 text-asphalt-600">{dcar?.name} · {money(done.total)}</p>
            <div className="no-print mt-6 flex justify-center gap-6 font-semibold text-bav-600"><Link to="/requests" className="hover:underline">{L('Meine Anfragen', 'My requests')}</Link><Link to="/" className="hover:underline">{L('Zur Startseite', 'Home')}</Link></div>
          </motion.div>
        </div>
      </div>
    )
  }

  const err = (k) => errors[k] && <p role="alert" className="mt-1 flex items-center gap-1 text-sm text-red-600"><AlertCircle size={14} />{L('Bitte ausfüllen / prüfen.', 'Please fill in / check.')}</p>

  return (
    <div className="on-light bg-snow pb-24 pt-28">
      <div className="mx-auto max-w-6xl px-5">
        <h1 className="text-5xl font-bold">{L('Buchungsanfrage', 'Booking request')}</h1>

        {/* stepper */}
        <ol className="mt-8 grid grid-cols-3 gap-3" aria-label={L('Fortschritt', 'Progress')}>
          {steps.map((s, i) => (
            <li key={s}>
              <button onClick={() => i <= step && go(i)} disabled={i > step} className="w-full text-left">
                <div className="h-1.5 overflow-hidden rounded bg-line"><motion.div className="h-full bg-sign-500" initial={false} animate={{ width: i <= step ? '100%' : '0%' }} transition={{ duration: 0.5 }} /></div>
                <p className={`mt-2 font-display text-lg font-semibold ${i === step ? 'text-asphalt-900' : 'text-asphalt-400'}`}>{i + 1}. {s}</p>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
                {step === 0 && (
                  <>
                    <div className="flex items-center gap-4">
                      <Img src={car.image} alt={car.name} className="h-24 w-36 rounded-lg object-cover" />
                      <div><h2 className="text-3xl font-semibold">{car.name}</h2><Link to={`/cars/${car.id}`} className="text-bav-600 hover:underline">{L('Fahrzeug ändern', 'Change car')}</Link></div>
                    </div>
                    <h3 className="mt-8 text-2xl font-semibold">{L('Extras', 'Extras')}</h3>
                    <div className="mt-3 space-y-3">
                      {EXTRAS.map((e) => (
                        <label key={e.id} className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border-2 p-4 ${extras.includes(e.id) ? 'border-bav-500 bg-bav-100' : 'border-line'}`}>
                          <span className="flex items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-bav-500" checked={extras.includes(e.id)} onChange={() => toggleExtra(e.id)} />{L(e.de, e.en)}</span>
                          <span className="text-asphalt-600">+{money(e.perDay)} / {L('Tag', 'day')}</span>
                        </label>
                      ))}
                    </div>
                    {errors.dates && <p role="alert" className="mt-4 flex items-center gap-2 text-red-600"><AlertCircle size={16} />{L('Bitte korrigieren Sie den Zeitraum.', 'Please correct the dates.')} <Link className="font-semibold underline" to="/fleet">{L('Zeitraum ändern', 'Change dates')}</Link></p>}
                  </>
                )}
                {step === 1 && (
                  <div className="space-y-5">
                    <h2 className="text-3xl font-semibold">{L('Ihre Daten', 'Your details')}</h2>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label><span className="mb-1 block font-medium">{L('Vorname', 'First name')} *</span><input className="field" autoComplete="given-name" value={f.first} onChange={set('first')} />{err('first')}</label>
                      <label><span className="mb-1 block font-medium">{L('Nachname', 'Last name')} *</span><input className="field" autoComplete="family-name" value={f.last} onChange={set('last')} />{err('last')}</label>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label><span className="mb-1 block font-medium">{L('E-Mail', 'Email')} *</span><input type="email" className="field" autoComplete="email" value={f.email} onChange={set('email')} />{err('email')}</label>
                      <label><span className="mb-1 block font-medium">{L('Telefon', 'Phone')} *</span><input type="tel" className="field" autoComplete="tel" value={f.phone} onChange={set('phone')} placeholder="+49 …" />{err('phone')}</label>
                    </div>
                    <label className="block"><span className="mb-1 block font-medium">{L('Flugnummer (optional)', 'Flight number (optional)')}</span><input className="field" value={f.flight} onChange={set('flight')} placeholder="LH 1234" /></label>
                    <label className="block"><span className="mb-1 block font-medium">{L('Anmerkungen (optional)', 'Notes (optional)')}</span><textarea rows={3} className="field resize-none" value={f.notes} onChange={set('notes')} /></label>
                  </div>
                )}
                {step === 2 && (
                  <div className="space-y-5">
                    <h2 className="text-3xl font-semibold">{L('Prüfen und senden', 'Review and send')}</h2>
                    <dl className="grid gap-x-6 gap-y-3 rounded-lg bg-snow p-5 sm:grid-cols-2">
                      <div><dt className="text-sm text-asphalt-600">{L('Name', 'Name')}</dt><dd className="font-semibold">{f.first} {f.last}</dd></div>
                      <div><dt className="text-sm text-asphalt-600">{L('E-Mail', 'Email')}</dt><dd className="break-all font-semibold">{f.email}</dd></div>
                      <div><dt className="text-sm text-asphalt-600">{L('Telefon', 'Phone')}</dt><dd className="font-semibold">{f.phone}</dd></div>
                      <div><dt className="text-sm text-asphalt-600">{L('Flugnummer', 'Flight')}</dt><dd className="font-semibold">{f.flight || '–'}</dd></div>
                    </dl>
                    <label className="flex items-start gap-3"><input type="checkbox" className="mt-1 h-5 w-5 accent-bav-500" checked={f.age} onChange={set('age')} /><span>{L('Ich bestätige, dass der Fahrer das Mindestalter erfüllt und einen gültigen Führerschein besitzt.', 'I confirm that the driver meets the minimum age and holds a valid driving licence.')}</span></label>
                    {err('age')}
                    <label className="flex items-start gap-3"><input type="checkbox" className="mt-1 h-5 w-5 accent-bav-500" checked={f.terms} onChange={set('terms')} /><span>{L('Ich habe die ', 'I have read the ')}<Link to="/datenschutz" className="text-bav-600 underline" target="_blank">{L('Datenschutzerklärung', 'privacy policy')}</Link>{L(' gelesen und bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden.', ' and agree that my details are used to process this request.')}</span></label>
                    {err('terms')}
                    {status === 'error' && <p role="alert" className="flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 p-4 text-red-800"><AlertCircle size={18} className="mt-0.5 shrink-0" />{L('Die Anfrage konnte nicht gesendet werden. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut, oder schreiben Sie an ', 'The request could not be sent. Please check your connection and try again, or write to ')}<a className="font-semibold underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
              <button onClick={() => go(step - 1)} disabled={step === 0} className="btn-line disabled:invisible">{L('Zurück', 'Back')}</button>
              {step < 2 ? (
                <button onClick={() => go(step + 1)} className="btn-sign">{L('Weiter', 'Continue')}</button>
              ) : (
                <button onClick={submit} disabled={status === 'sending'} className="btn-sign">
                  {status === 'sending' ? <><Loader2 size={18} className="animate-spin" /> {L('Wird gesendet …', 'Sending …')}</> : <><Send size={18} /> {L('Anfrage senden', 'Send request')}</>}
                </button>
              )}
            </div>
          </div>

          <aside><div className="sticky top-24 rounded-2xl border border-line bg-white p-6 shadow-sm"><PriceSummary car={car} search={search} extraIds={extras} /></div></aside>
        </div>
      </div>
    </div>
  )
}
