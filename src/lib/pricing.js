import { EXTRAS, VAT } from '../data/site'

export const pad = (n) => String(n).padStart(2, '0')
export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const combine = (date, time) => new Date(`${date}T${time}:00`)

export const TIMES = Array.from({ length: 48 }, (_, i) => `${pad(Math.floor(i / 2))}:${i % 2 ? '30' : '00'}`)

export function defaultSearch() {
  const a = new Date()
  a.setDate(a.getDate() + 1)
  const b = new Date(a)
  b.setDate(b.getDate() + 3)
  return { pickupLoc: 't2', returnLoc: 't2', pickupDate: toISO(a), pickupTime: '10:00', returnDate: toISO(b), returnTime: '10:00' }
}

export function validateSearch(s) {
  const a = combine(s.pickupDate, s.pickupTime)
  const b = combine(s.returnDate, s.returnTime)
  if (isNaN(a) || isNaN(b)) return 'invalid'
  if (a < new Date(Date.now() - 3600 * 1000)) return 'past'
  if (b <= a) return 'order'
  return null
}

export function rentalDays(s) {
  const ms = combine(s.returnDate, s.returnTime) - combine(s.pickupDate, s.pickupTime)
  if (!(ms > 0)) return 0
  return Math.max(1, Math.ceil(ms / 86400000))
}

export function priceOf(car, extraIds, days) {
  const d = Math.max(days, 1)
  const base = car.price * d
  const extras = EXTRAS.filter((e) => extraIds.includes(e.id)).map((e) => ({ ...e, total: e.perDay * d }))
  const extrasTotal = extras.reduce((s, e) => s + e.total, 0)
  const total = base + extrasTotal
  return { days: d, base, extras, extrasTotal, total, vat: total - total / (1 + VAT) }
}

export function makeReference() {
  return `AW-${Date.now().toString(36).toUpperCase().slice(-6)}${Math.random().toString(36).toUpperCase().slice(2, 4)}`
}
