import { CalendarClock, MapPin } from 'lucide-react'
import { useLang } from '../i18n/Lang'
import { LOCATIONS } from '../data/site'
import { combine, priceOf, rentalDays } from '../lib/pricing'

export const locName = (id, L) => {
  const l = LOCATIONS.find((x) => x.id === id) || LOCATIONS[0]
  return L(l.de, l.en)
}

export default function PriceSummary({ car, search, extraIds }) {
  const { L, money, fmtDate } = useLang()
  const days = rentalDays(search)
  const p = priceOf(car, extraIds, days)
  const f = (d, t) => fmtDate(combine(d, t), { dateStyle: 'medium', timeStyle: 'short' })
  return (
    <div className="space-y-4 text-[16px]">
      <div className="space-y-2 text-asphalt-600">
        <p className="flex gap-2"><CalendarClock size={18} className="mt-0.5 shrink-0" /><span><strong className="text-asphalt-900">{L('Abholung', 'Pickup')}:</strong> {f(search.pickupDate, search.pickupTime)}</span></p>
        <p className="flex gap-2"><CalendarClock size={18} className="mt-0.5 shrink-0" /><span><strong className="text-asphalt-900">{L('Rückgabe', 'Return')}:</strong> {f(search.returnDate, search.returnTime)}</span></p>
        <p className="flex gap-2"><MapPin size={18} className="mt-0.5 shrink-0" /><span>{locName(search.pickupLoc, L)}</span></p>
      </div>
      <dl className="space-y-2 border-t border-line pt-4">
        <div className="flex justify-between gap-4"><dt>{car.name} · {p.days} {p.days === 1 ? L('Tag', 'day') : L('Tage', 'days')}</dt><dd className="font-semibold">{money(p.base)}</dd></div>
        {p.extras.map((e) => (
          <div key={e.id} className="flex justify-between gap-4 text-asphalt-600"><dt>{L(e.de, e.en)}</dt><dd>{money(e.total)}</dd></div>
        ))}
      </dl>
      <div className="border-t-2 border-asphalt-900 pt-4">
        <div className="flex items-baseline justify-between"><span className="font-display text-xl font-semibold">{L('Gesamtpreis', 'Total price')}</span><span className="font-display text-4xl font-bold">{money(p.total)}</span></div>
        <p className="mt-1 text-sm text-asphalt-600">{L(`inkl. 19 % MwSt. (${money(p.vat)}), Haftpflicht und unbegrenzten km in Deutschland`, `incl. 19% VAT (${money(p.vat)}), liability insurance and unlimited km in Germany`)}</p>
      </div>
    </div>
  )
}
