// ─────────────────────────────────────────────────────────────
//  ALL BUSINESS DATA IN ONE PLACE.
//  Items marked  TODO-CLIENT  must be confirmed / replaced by the client before going live.
// ─────────────────────────────────────────────────────────────
export const SITE = {
  brand: 'AARWE Carentel',
  legalName: 'AARWE CARENTEL SERVICES GMBH',
  street: 'Terminalstraße Mitte 18',
  city: '85356 München-Flughafen',
  country: { de: 'Deutschland', en: 'Germany' },
  register: 'Amtsgericht München HRB 196527',
  phone: '+49 89 0000 0000', // TODO-CLIENT: real phone number (this is the placeholder from the current site)
  email: 'info@aarwe-carentel.de', // TODO-CLIENT: booking requests and contact messages are sent to this address
  managingDirector: '[TODO-CLIENT: Geschäftsführer]',
  vatId: '[TODO-CLIENT: USt-IdNr.]',
  mapQuery: 'Terminalstraße Mitte 18, 85356 München-Flughafen',
}

export const HERO_IMAGE = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1600&q=75'

export const LOCATIONS = [
  { id: 't1', de: 'Flughafen München (MUC), Terminal 1', en: 'Munich Airport (MUC), Terminal 1' },
  { id: 't2', de: 'Flughafen München (MUC), Terminal 2', en: 'Munich Airport (MUC), Terminal 2' },
]

export const CATEGORIES = [
  { id: 'economy', de: 'Economy', en: 'Economy' },
  { id: 'sedan', de: 'Limousine', en: 'Sedan' },
  { id: 'suv', de: 'SUV', en: 'SUV' },
  { id: 'luxury', de: 'Luxus', en: 'Luxury' },
  { id: 'premium', de: 'Premium', en: 'Premium' },
]

const u = (id) => `https://images.unsplash.com/${id}?w=800&q=75`

// price = € per day incl. VAT (from the current website). seats / bags / transmission as shown there.
export const FLEET = [
  { id: 'vw-polo', name: 'Volkswagen Polo', category: 'economy', seats: 5, bags: 2, trans: 'manual', price: 39, image: u('photo-1609521263047-f8f205293f24') },
  { id: 'opel-corsa', name: 'Opel Corsa', category: 'economy', seats: 5, bags: 2, trans: 'auto', price: 45, image: u('photo-1541899481282-d53bffe3c35d') },
  { id: 'vw-passat', name: 'Volkswagen Passat', category: 'sedan', seats: 5, bags: 4, trans: 'auto', price: 79, image: u('photo-1606664515524-ed2f786a0bd6') },
  { id: 'bmw-3er', name: 'BMW 3 Series', category: 'sedan', seats: 5, bags: 3, trans: 'auto', price: 99, image: u('photo-1555215695-3004980ad54e') },
  { id: 'vw-tiguan', name: 'Volkswagen Tiguan', category: 'suv', seats: 5, bags: 4, trans: 'auto', price: 95, image: u('photo-1606016159991-dfe4f2746ad5') },
  { id: 'bmw-x5', name: 'BMW X5', category: 'suv', seats: 5, bags: 5, trans: 'auto', price: 159, image: u('photo-1556189250-72ba954cfc2b') },
  { id: 'mercedes-e', name: 'Mercedes-Benz E-Class', category: 'luxury', seats: 5, bags: 4, trans: 'auto', price: 179, image: u('photo-1618843479313-40f8afb4b4d8') },
  { id: 'mercedes-s', name: 'Mercedes-Benz S-Class', category: 'luxury', seats: 5, bags: 4, trans: 'auto', price: 299, image: u('photo-1563720223185-11003d516935') },
  { id: 'porsche-911', name: 'Porsche 911 Carrera', category: 'premium', seats: 4, bags: 1, trans: 'auto', price: 399, image: u('photo-1503376780353-7e6692767b70') },
  { id: 'porsche-cayenne', name: 'Porsche Cayenne', category: 'premium', seats: 5, bags: 4, trans: 'auto', price: 349, image: u('photo-1614200179396-2bdb77ebf81b') },
]

// SAMPLE extras and prices — TODO-CLIENT: replace with the real offer.
export const EXTRAS = [
  { id: 'driver', perDay: 7, de: 'Zusätzlicher Fahrer', en: 'Additional driver' },
  { id: 'gps', perDay: 8, de: 'Navigationsgerät', en: 'Navigation device' },
  { id: 'child', perDay: 6, de: 'Kindersitz', en: 'Child seat' },
  { id: 'cover', perDay: 15, de: 'Vollkasko ohne Selbstbeteiligung', en: 'Full coverage, zero excess' },
]

export const VAT = 0.19
