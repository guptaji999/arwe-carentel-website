import { Link } from 'react-router-dom'
import { Gauge, PlaneLanding, ShieldCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Counter from '../components/Counter'
import { useLang } from '../i18n/Lang'
import useSEO from '../lib/useSEO'
import { CATEGORIES, FLEET, SITE } from '../data/site'

export default function About() {
  const { L } = useLang()
  useSEO(L('Über uns – AARWE Carentel Flughafen München', 'About us – AARWE Carentel Munich Airport'), L('AARWE CARENTEL SERVICES GMBH – Premium-Autovermietung am Flughafen München.', 'AARWE CARENTEL SERVICES GMBH – premium car rental at Munich Airport.'))
  const stats = [
    [CATEGORIES.length, L('Fahrzeugklassen', 'Vehicle classes')],
    [FLEET.length, L('Fahrzeugmodelle', 'Vehicle models')],
    [2, L('Terminals', 'Terminals')],
  ]
  const values = [
    [PlaneLanding, L('Pünktlich am Terminal', 'On time at the terminal'), L('Wir planen die Übergabe rund um Ihre Ankunft, damit Sie nicht warten.', 'We plan the handover around your arrival so you do not wait.')],
    [ShieldCheck, L('Klare Konditionen', 'Clear terms'), L('Preise in Euro inklusive MwSt., Haftpflicht und unbegrenzten Kilometern innerhalb Deutschlands.', 'Prices in euros including VAT, liability insurance and unlimited kilometres within Germany.')],
    [Gauge, L('Deutsche Ingenieurskunst', 'German engineering'), L('Junge Fahrzeuge deutscher Premium-Marken, gepflegt und gewartet.', 'Recent vehicles from German premium brands, cleaned and serviced.')],
  ]
  return (
    <>
      <PageHeader title={L('Über AARWE', 'About AARWE')} />
      <section className="on-light bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2">
          <div>
            <p className="text-2xl leading-relaxed">{L(`${SITE.legalName} ist Ihr Premium-Autovermieter direkt am Flughafen München. Wir verbinden deutsche Ingenieurskunst mit persönlichem Service.`, `${SITE.legalName} is your premium car rental company right at Munich Airport. We combine German engineering with personal service.`)}</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-asphalt-600">{L('Ob Geschäftsreise, Urlaub in den Alpen oder ein besonderer Anlass: Wir haben das passende Fahrzeug und übergeben es Ihnen pünktlich am Terminal.', 'Whether a business trip, a holiday in the Alps or a special occasion: we have the right car and hand it over to you on time at the terminal.')}</p>
            <p className="mt-8 text-sm text-asphalt-600">{SITE.legalName} · {SITE.street}, {SITE.city} · {SITE.register}</p>
            <Link to="/fleet" className="btn-sign mt-8">{L('Flotte ansehen', 'View the fleet')}</Link>
          </div>
          <div className="grid grid-cols-3 gap-4 self-start">
            {stats.map(([n, l]) => (
              <div key={l} className="rounded-xl bg-asphalt-900 p-5 text-white">
                <p className="font-display text-6xl font-bold text-sign-500"><Counter to={n} /></p>
                <p className="mt-1 text-asphalt-200">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-snow py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-4xl font-bold">{L('Worauf Sie sich verlassen können', 'What you can rely on')}</h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {values.map(([Icon, t, d]) => (
              <div key={t} className="grid items-center gap-5 py-7 md:grid-cols-[88px_1fr_1.4fr]">
                <span className="flex h-[72px] w-[72px] items-center justify-center rounded-lg bg-sign-500"><Icon size={36} /></span>
                <h3 className="text-3xl font-semibold">{t}</h3>
                <p className="text-lg text-asphalt-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
