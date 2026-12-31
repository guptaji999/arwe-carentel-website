import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { useLang } from '../i18n/Lang'
import useSEO from '../lib/useSEO'
import { SITE } from '../data/site'

const empty = { name: '', email: '', reference: '', message: '', consent: false }

export default function Contact() {
  const { L, lang } = useLang()
  const [f, setF] = useState(empty)
  const [status, setStatus] = useState('idle')
  useSEO(L('Kontakt – ARWE Carrental Flughafen München', 'Contact – ARWE Carrental Munich Airport'), L('Kontaktieren Sie ARWE Carrental am Flughafen München.', 'Contact ARWE Carrental at Munich Airport.'))
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: `Kontaktanfrage von ${f.name}`, _template: 'table', _captcha: 'false', Name: f.name, 'E-Mail': f.email, Referenz: f.reference || '-', Nachricht: f.message }),
      })
      if (!res.ok) throw new Error('x')
      setStatus('sent')
      setF(empty)
    } catch { setStatus('error') }
  }

  return (
    <>
      <PageHeader title={L('Kontakt', 'Contact')} text={L('Wir sind für Sie da. Schreiben Sie uns.', 'We are here for you. Write to us.')} />
      <section className="on-light bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <address className="space-y-5 not-italic text-lg">
              <p className="flex gap-3"><MapPin className="mt-1 shrink-0 text-bav-500" /><span><strong>{SITE.legalName}</strong><br />{SITE.street}<br />{SITE.city}<br />{SITE.country[lang]}</span></p>
              <p><a className="flex items-center gap-3 hover:text-bav-600" href={`tel:${SITE.phone.replace(/\s/g, '')}`}><Phone className="text-bav-500" /> {SITE.phone}</a></p>
              <p><a className="flex items-center gap-3 break-all hover:text-bav-600" href={`mailto:${SITE.email}`}><Mail className="shrink-0 text-bav-500" /> {SITE.email}</a></p>
            </address>
            <div className="mt-8 overflow-hidden rounded-xl border border-line">
              <iframe title={L('Standort auf der Karte', 'Location map')} src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`} className="h-72 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>

          <form onSubmit={submit} className="space-y-5 rounded-2xl bg-snow p-6 md:p-8">
            <h2 className="text-3xl font-semibold">{L('Nachricht senden', 'Send a message')}</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <label><span className="mb-1 block font-medium">{L('Name', 'Name')} *</span><input className="field" required value={f.name} onChange={set('name')} autoComplete="name" /></label>
              <label><span className="mb-1 block font-medium">{L('E-Mail', 'Email')} *</span><input type="email" className="field" required value={f.email} onChange={set('email')} autoComplete="email" /></label>
            </div>
            <label className="block"><span className="mb-1 block font-medium">{L('Referenznummer (optional)', 'Reference number (optional)')}</span><input className="field" value={f.reference} onChange={set('reference')} placeholder="AW-XXXXXX" /></label>
            <label className="block"><span className="mb-1 block font-medium">{L('Nachricht', 'Message')} *</span><textarea rows={5} required className="field resize-none" value={f.message} onChange={set('message')} /></label>
            <label className="flex items-start gap-3"><input type="checkbox" required className="mt-1 h-5 w-5 accent-bav-500" checked={f.consent} onChange={set('consent')} /><span className="text-[15px]">{L('Ich stimme zu, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden (siehe Datenschutz).', 'I agree that my details are used to process my enquiry (see privacy policy).')}</span></label>
            <button type="submit" disabled={status === 'sending'} className="btn-sign w-full !py-4">
              {status === 'sending' ? <><Loader2 size={18} className="animate-spin" /> {L('Wird gesendet …', 'Sending …')}</> : <><Send size={18} /> {L('Nachricht senden', 'Send message')}</>}
            </button>
            <AnimatePresence>
              {status === 'sent' && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} role="status" className="flex items-center gap-2 rounded-lg border border-green-300 bg-green-50 p-4 text-green-900"><CheckCircle2 size={18} /> {L('Nachricht gesendet. Wir melden uns bei Ihnen.', 'Message sent. We will get back to you.')}</motion.p>}
              {status === 'error' && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} role="alert" className="flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 p-4 text-red-800"><AlertCircle size={18} className="mt-0.5 shrink-0" /> {L('Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder schreiben Sie an ', 'Sending failed. Please try again or write to ')}<a className="font-semibold underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></motion.p>}
            </AnimatePresence>
          </form>
        </div>
      </section>
    </>
  )
}
