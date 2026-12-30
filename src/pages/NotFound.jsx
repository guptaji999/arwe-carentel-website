import { Link } from 'react-router-dom'
import { useLang } from '../i18n/Lang'

export default function NotFound() {
  const { L } = useLang()
  return (
    <section className="bg-asphalt-900 px-5 pb-24 pt-44 text-center text-white">
      <p className="font-display text-8xl font-bold text-sign-500">404</p>
      <h1 className="mt-4 text-4xl font-bold">{L('Diese Seite gibt es nicht', 'This page does not exist')}</h1>
      <p className="mt-3 text-asphalt-200">{L('Der Link ist falsch oder die Seite wurde verschoben.', 'The link is wrong or the page has moved.')}</p>
      <div className="mt-8 flex justify-center gap-4"><Link to="/" className="btn-sign">{L('Zur Startseite', 'Home')}</Link><Link to="/fleet" className="btn-line !text-white !border-white/40 hover:!bg-white hover:!text-asphalt-900">{L('Zur Flotte', 'To the fleet')}</Link></div>
    </section>
  )
}
