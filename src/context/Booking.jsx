import { createContext, useContext, useEffect, useState } from 'react'
import { combine, defaultSearch } from '../lib/pricing'

const Ctx = createContext(null)

const load = (k, fb) => {
  try {
    const v = localStorage.getItem(k)
    return v ? JSON.parse(v) : fb
  } catch {
    return fb
  }
}
const save = (k, v) => {
  try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* ignore */ }
}

export function BookingProvider({ children }) {
  const [search, setSearch] = useState(() => {
    const s = load('arwe_search', null)
    return s && combine(s.pickupDate, s.pickupTime) > new Date() ? s : defaultSearch()
  })
  const [carId, setCarId] = useState(null)
  const [extras, setExtras] = useState([])
  const [favs, setFavs] = useState(() => load('arwe_favs', []))
  const [requests, setRequests] = useState(() => load('arwe_requests', []))

  useEffect(() => save('arwe_search', search), [search])
  useEffect(() => save('arwe_favs', favs), [favs])
  useEffect(() => save('arwe_requests', requests), [requests])

  const toggleFav = (id) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))
  const toggleExtra = (id) => setExtras((e) => (e.includes(id) ? e.filter((x) => x !== id) : [...e, id]))
  const addRequest = (r) => setRequests((list) => [r, ...list].slice(0, 20))
  const removeRequest = (ref) => setRequests((list) => list.filter((r) => r.reference !== ref))

  return (
    <Ctx.Provider value={{ search, setSearch, carId, setCarId, extras, setExtras, toggleExtra, favs, toggleFav, requests, addRequest, removeRequest }}>
      {children}
    </Ctx.Provider>
  )
}

export const useBooking = () => useContext(Ctx)
