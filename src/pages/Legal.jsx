import { TriangleAlert } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { useLang } from '../i18n/Lang'
import useSEO from '../lib/useSEO'
import { SITE } from '../data/site'

// TEMPLATE ONLY. A German company needs a legally checked Impressum and privacy policy.
// The client (or their lawyer) must complete and approve every [TODO-CLIENT] item before launch.
export default function Legal({ kind }) {
  const { L, lang } = useLang()
  const isImp = kind === 'impressum'
  const title = isImp ? L('Impressum', 'Legal notice') : L('Datenschutzerklärung', 'Privacy policy')
  useSEO(`${title} – ARWE Carrental`, '')
  return (
    <>
      <PageHeader title={title} />
      <section className="on-light bg-white py-14">
        <div className="mx-auto max-w-3xl space-y-8 px-5 text-lg leading-relaxed">
          <p className="flex gap-3 rounded-lg border border-sign-600 bg-sign-300/40 p-4 text-base"><TriangleAlert className="mt-0.5 shrink-0" />{L('Entwurf: Diese Seite muss vom Betreiber vervollständigt und rechtlich geprüft werden, bevor die Website online geht.', 'Draft: the operator must complete this page and have it legally reviewed before the website goes live.')}</p>

          {isImp ? (
            <>
              <div><h2 className="text-2xl font-semibold">{L('Angaben gemäß § 5 DDG', 'Information pursuant to § 5 DDG')}</h2><p className="mt-2">{SITE.legalName}<br />{SITE.street}<br />{SITE.city}<br />{SITE.country[lang]}</p></div>
              <div><h2 className="text-2xl font-semibold">{L('Registereintrag', 'Commercial register')}</h2><p className="mt-2">{SITE.register}</p></div>
              <div><h2 className="text-2xl font-semibold">{L('Vertreten durch', 'Represented by')}</h2><p className="mt-2">{L('Geschäftsführer', 'Managing director')}: {SITE.managingDirector}</p></div>
              <div><h2 className="text-2xl font-semibold">{L('Umsatzsteuer-ID', 'VAT ID')}</h2><p className="mt-2">{SITE.vatId}</p></div>
              <div><h2 className="text-2xl font-semibold">{L('Kontakt', 'Contact')}</h2><p className="mt-2">{L('Telefon', 'Phone')}: {SITE.phone}<br />E-Mail: {SITE.email}</p></div>
            </>
          ) : (
            <>
              <div><h2 className="text-2xl font-semibold">{L('1. Verantwortlicher', '1. Controller')}</h2><p className="mt-2">{SITE.legalName}, {SITE.street}, {SITE.city}. E-Mail: {SITE.email}</p></div>
              <div><h2 className="text-2xl font-semibold">{L('2. Welche Daten wir verarbeiten', '2. What data we process')}</h2><p className="mt-2">{L('Wenn Sie eine Buchungsanfrage oder eine Nachricht senden, verarbeiten wir Ihren Namen, Ihre E-Mail-Adresse, Telefonnummer, optional Ihre Flugnummer sowie die Angaben zu Fahrzeug und Zeitraum. Zweck ist die Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b DSGVO).', 'When you send a booking request or a message, we process your name, email address, phone number, optionally your flight number, and the vehicle and date details. The purpose is to handle your request (Art. 6(1)(b) GDPR).')}</p></div>
              <div><h2 className="text-2xl font-semibold">{L('3. Versand der Formulare', '3. Form delivery')}</h2><p className="mt-2">{L('Formulare werden über einen externen Dienstleister (FormSubmit) als E-Mail an uns zugestellt. [TODO-CLIENT: Auftragsverarbeitung und Angaben zum Dienstleister prüfen oder durch eigenen Server ersetzen.]', 'Forms are delivered to us by email through an external provider (FormSubmit). [TODO-CLIENT: check the data-processing agreement and provider details, or replace with your own server.]')}</p></div>
              <div><h2 className="text-2xl font-semibold">{L('4. Speicher auf Ihrem Gerät', '4. Storage on your device')}</h2><p className="mt-2">{L('Diese Website setzt keine Tracking- oder Werbe-Cookies. Im lokalen Speicher Ihres Browsers werden nur Ihre Sprache, gemerkte Fahrzeuge, Ihre letzte Suche und gesendete Anfragen abgelegt. Sie können diese Daten jederzeit in den Browsereinstellungen löschen.', 'This website sets no tracking or advertising cookies. Your browser’s local storage only holds your language, saved cars, your latest search and sent requests. You can delete this data at any time in your browser settings.')}</p></div>
              <div><h2 className="text-2xl font-semibold">{L('5. Externe Inhalte', '5. External content')}</h2><p className="mt-2">{L('Schriften (Google Fonts), Fahrzeugfotos (Unsplash) und die Karte (Google Maps) werden von externen Servern geladen. Dabei kann Ihre IP-Adresse übertragen werden. [TODO-CLIENT: Schriften lokal einbinden und Karte erst nach Einwilligung laden, falls gewünscht.]', 'Fonts (Google Fonts), car photos (Unsplash) and the map (Google Maps) are loaded from external servers, which may transmit your IP address. [TODO-CLIENT: host fonts locally and load the map only after consent, if desired.]')}</p></div>
              <div><h2 className="text-2xl font-semibold">{L('6. Ihre Rechte', '6. Your rights')}</h2><p className="mt-2">{L('Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch sowie auf Beschwerde bei einer Aufsichtsbehörde. Schreiben Sie uns dazu an ', 'You have the right to access, rectification, erasure, restriction, data portability and objection, and to lodge a complaint with a supervisory authority. Write to us at ')}{SITE.email}.</p></div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
