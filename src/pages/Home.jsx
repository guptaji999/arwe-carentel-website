import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, BadgeEuro, CarFront, PlaneLanding, Sparkles } from 'lucide-react'
import SearchBoard from '../components/SearchBoard'
import CarCard from '../components/CarCard'
import Faq from '../components/Faq'
import Img from '../components/Img'
import { useLang } from '../i18n/Lang'
import useSEO from '../lib/useSEO'
import { CATEGORIES, FLEET, HERO_IMAGE } from '../data/site'

function Hero() {
  const { L } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])

  return (
    <section ref={ref} className="relative overflow-hidden bg-asphalt-950 pb-16 pt-36 text-white md:pb-24 md:pt-44">
      <motion.img src={HERO_IMAGE} alt="" aria-hidden style={{ y }} className="absolute inset-0 h-[125%] w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-asphalt-950 via-asphalt-950/80 to-asphalt-950/20" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-asphalt-950/70 to-transparent" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5">
        {/* wayfinding sign */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-3 rounded-md bg-sign-500 px-4 py-2 font-display text-xl font-bold text-asphalt-900">
          <PlaneLanding size={24} />
          {L('Terminal 1 und 2', 'Terminals 1 and 2')}
          <ArrowRight size={22} />
        </motion.div>

        <h1 className="mt-6 max-w-3xl text-6xl font-bold leading-[0.95] md:text-8xl">
          {[L('Landen,', 'Land,'), L('einsteigen,', 'get in,'), L('losfahren.', 'drive off.')].map((w, i) => (
            <span key={w} className="block overflow-hidden pb-1">
              <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-6 max-w-xl text-xl leading-relaxed text-asphalt-200">
          {L('Wählen Sie aus unserer gepflegten Flotte, von sparsam bis exklusiv. Wir übergeben Ihr Fahrzeug direkt am Terminal.', 'Choose from our well-kept fleet, from economical to exclusive. We hand over your car right at the terminal.')}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.7 }} className="mt-10 max-w-6xl">
          <SearchBoard />
        </motion.div>
      </div>
    </section>
  )
}

function Why() {
  const { L } = useLang()
  const items = [
    { icon: PlaneLanding, t: L('Abholung am Terminal', 'Pickup at the terminal'), d: L('Persönliche Übergabe direkt am Flughafen München, Terminal 1 und 2.', 'Personal handover right at Munich Airport, Terminals 1 and 2.') },
    { icon: BadgeEuro, t: L('Transparente Preise', 'Transparent prices'), d: L('Alle Preise in Euro inklusive MwSt., Haftpflicht und unbegrenzten Kilometern innerhalb Deutschlands.', 'All prices in euros including VAT, liability insurance and unlimited kilometres within Germany.') },
    { icon: Sparkles, t: L('Gepflegte Premium-Flotte', 'Well-kept premium fleet'), d: L('Junge Fahrzeuge deutscher Premium-Marken, sorgfältig gereinigt und gewartet.', 'Recent vehicles from German premium brands, carefully cleaned and serviced.') },
  ]
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="text-4xl font-bold md:text-5xl">{L('Warum AARWE', 'Why AARWE')}</h2>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {items.map((it) => (
            <div key={it.t} className="grid items-center gap-5 py-7 md:grid-cols-[88px_1fr_1.4fr]">
              <span className="flex h-[72px] w-[72px] items-center justify-center rounded-lg bg-sign-500"><it.icon size={36} className="text-asphalt-900" /></span>
              <h3 className="text-3xl font-semibold">{it.t}</h3>
              <p className="text-lg text-asphalt-600">{it.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Categories() {
  const { L } = useLang()
  return (
    <section className="bg-snow py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-bold md:text-5xl">{L('Fahrzeugklassen', 'Vehicle classes')}</h2>
          <Link to="/fleet" className="inline-flex items-center gap-2 font-semibold text-bav-600 hover:underline">{L('Gesamte Flotte ansehen', 'View the whole fleet')} <ArrowRight size={18} /></Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((c) => {
            const car = FLEET.find((f) => f.category === c.id)
            const from = Math.min(...FLEET.filter((f) => f.category === c.id).map((f) => f.price))
            return (
              <Link key={c.id} to={`/fleet?category=${c.id}`} className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-asphalt-900">
                <Img src={car.image} alt="" className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-asphalt-950 via-asphalt-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="text-3xl font-bold">{L(c.de, c.en)}</h3>
                  <p className="text-asphalt-200">{L('ab', 'from')} {from} € / {L('Tag', 'day')}</p>
                </div>
                <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-sign-500 text-asphalt-900 opacity-0 transition-opacity group-hover:opacity-100"><ArrowRight size={20} /></span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Featured() {
  const { L } = useLang()
  const picks = ['vw-polo', 'bmw-3er', 'bmw-x5'].map((id) => FLEET.find((c) => c.id === id))
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="text-4xl font-bold md:text-5xl">{L('Beliebte Fahrzeuge', 'Popular cars')}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">{picks.map((c) => <CarCard key={c.id} car={c} />)}</div>
      </div>
    </section>
  )
}

function Steps() {
  const { L } = useLang()
  const steps = [
    [L('Zeitraum wählen', 'Choose your dates'), L('Abholort, Datum und Uhrzeit angeben.', 'Enter pickup place, date and time.')],
    [L('Fahrzeug und Extras', 'Car and extras'), L('Fahrzeug aussuchen, Extras dazubuchen, den Gesamtpreis sehen.', 'Pick a car, add extras and see the total price.')],
    [L('Anfrage senden', 'Send your request'), L('Ihre Daten eingeben und die Buchungsanfrage absenden.', 'Enter your details and send the booking request.')],
    [L('Bestätigung und Übergabe', 'Confirmation and handover'), L('Wir bestätigen per E-Mail. Am Terminal übergeben wir Ihnen den Schlüssel.', 'We confirm by email. At the terminal we hand you the key.')],
  ]
  return (
    <section className="bg-asphalt-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="text-4xl font-bold md:text-5xl">{L('So funktioniert die Buchung', 'How booking works')}</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <motion.li key={t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="relative border-t-4 border-sign-500 pt-5">
              <span className="font-display text-5xl font-bold text-sign-500">{i + 1}</span>
              <h3 className="mt-2 text-2xl font-semibold">{t}</h3>
              <p className="mt-2 text-asphalt-200">{d}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function FaqSection() {
  const { L } = useLang()
  const items = [
    [L('Wo hole ich das Fahrzeug ab?', 'Where do I pick up the car?'), L('Direkt am Flughafen München, Terminal 1 oder 2. Den genauen Treffpunkt nennen wir Ihnen in der Bestätigung.', 'Right at Munich Airport, Terminal 1 or 2. We will give you the exact meeting point in the confirmation.')],
    [L('Was ist im Preis enthalten?', 'What is included in the price?'), L('Die angezeigten Preise sind Euro-Preise inklusive MwSt., Haftpflicht und unbegrenzten Kilometern innerhalb Deutschlands. Extras buchen Sie optional dazu.', 'Prices are in euros including VAT, liability insurance and unlimited kilometres within Germany. You can add extras optionally.')],
    [L('Ist meine Buchung sofort verbindlich?', 'Is my booking binding immediately?'), L('Sie senden zunächst eine Buchungsanfrage. Verbindlich wird sie, sobald wir die Verfügbarkeit geprüft und per E-Mail bestätigt haben.', 'You first send a booking request. It becomes binding once we have checked availability and confirmed by email.')],
    [L('Was muss ich zur Abholung mitbringen?', 'What do I need to bring?'), L('Bitte bringen Sie Ihren gültigen Führerschein und Ihren Ausweis oder Reisepass mit. Details zu Mindestalter und Kaution nennen wir in der Bestätigung.', 'Please bring your valid driving licence and ID or passport. We will give details on minimum age and deposit in the confirmation.')],
    [L('Kann ich meine Anfrage ändern?', 'Can I change my request?'), L('Ja. Schreiben Sie uns mit Ihrer Referenznummer über das Kontaktformular oder per E-Mail.', 'Yes. Write to us with your reference number via the contact form or by email.')],
  ]
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-4xl px-5">
        <h2 className="text-4xl font-bold md:text-5xl">{L('Häufige Fragen', 'Frequently asked questions')}</h2>
        <div className="mt-10"><Faq items={items} /></div>
      </div>
    </section>
  )
}

export default function Home() {
  const { L } = useLang()
  useSEO(L('AARWE Carentel – Premium-Autovermietung am Flughafen München', 'AARWE Carentel – Premium car rental at Munich Airport'), L('Mietwagen am Flughafen München: Economy, Limousine, SUV, Luxus und Premium. Online anfragen, am Terminal abholen.', 'Car rental at Munich Airport: economy, sedan, SUV, luxury and premium. Request online, pick up at the terminal.'))
  return (
    <>
      <Hero />
      <Why />
      <Categories />
      <Featured />
      <Steps />
      <FaqSection />
      <section className="bg-sign-500 py-16">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5">
          <h2 className="text-4xl font-bold text-asphalt-900 md:text-5xl">{L('Bereit für Ihre Fahrt?', 'Ready for your trip?')}</h2>
          <Link to="/fleet" className="btn-dark !px-8 !py-4 text-lg"><CarFront size={22} /> {L('Jetzt buchen', 'Book now')}</Link>
        </div>
      </section>
    </>
  )
}
