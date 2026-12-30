import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Brand } from './Navbar'
import { useLang } from '../i18n/Lang'
import { SITE } from '../data/site'

export default function Footer() {
  const { L, lang } = useLang()
  return (
    <footer className="bg-asphalt-900 text-white">
      <div className="h-1 bg-sign-500" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Brand />
          <p className="mt-4 max-w-xs text-asphalt-200">{L('Premium-Autovermietung am Flughafen München.', 'Premium car rental at Munich Airport.')}</p>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-sign-500">{L('Adresse', 'Address')}</h3>
          <address className="mt-3 flex gap-3 not-italic text-asphalt-200">
            <MapPin size={18} className="mt-1 shrink-0 text-sign-500" />
            <span>{SITE.legalName}<br />{SITE.street}<br />{SITE.city}<br />{SITE.country[lang]}</span>
          </address>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-sign-500">{L('Kontakt', 'Contact')}</h3>
          <ul className="mt-3 space-y-3 text-asphalt-200">
            <li><a className="flex items-center gap-3 hover:text-white" href={`tel:${SITE.phone.replace(/\s/g, '')}`}><Phone size={18} className="text-sign-500" /> {SITE.phone}</a></li>
            <li><a className="flex items-center gap-3 break-all hover:text-white" href={`mailto:${SITE.email}`}><Mail size={18} className="shrink-0 text-sign-500" /> {SITE.email}</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-sign-500">{L('Rechtliches', 'Legal')}</h3>
          <ul className="mt-3 space-y-2 text-asphalt-200">
            <li><Link className="hover:text-white" to="/impressum">{L('Impressum', 'Legal notice')}</Link></li>
            <li><Link className="hover:text-white" to="/datenschutz">{L('Datenschutz', 'Privacy policy')}</Link></li>
            <li><Link className="hover:text-white" to="/contact">{L('Kontakt', 'Contact')}</Link></li>
            <li><Link className="hover:text-white" to="/requests">{L('Meine Anfragen', 'My requests')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-asphalt-700 py-5 text-center text-sm text-asphalt-400">
        © {new Date().getFullYear()} {SITE.legalName} · {SITE.register}
      </div>
    </footer>
  )
}
