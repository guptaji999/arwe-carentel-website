// Builds a calendar file (.ics) for the car pickup so the customer can add it to their calendar.
const stamp = (date, time) => `${date.replaceAll('-', '')}T${time.replace(':', '')}00`

export function downloadIcs({ reference, carName, locationName, pickupDate, pickupTime, returnDate, returnTime, brand, address }) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${brand}//Booking//EN`,
    'BEGIN:VEVENT',
    `UID:${reference}@aarwe-carentel`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART:${stamp(pickupDate, pickupTime)}`,
    `DTEND:${stamp(returnDate, returnTime)}`,
    `SUMMARY:${brand}: ${carName}`,
    `LOCATION:${locationName}, ${address}`,
    `DESCRIPTION:Reference ${reference}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([lines], { type: 'text/calendar' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `${reference}.ics`
  a.click()
  URL.revokeObjectURL(url)
}
