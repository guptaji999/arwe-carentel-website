import { Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import PageTransition from './components/PageTransition'
import CookieNotice from './components/CookieNotice'
import Home from './pages/Home'
import Fleet from './pages/Fleet'
import CarDetail from './pages/CarDetail'
import Booking from './pages/Booking'
import Requests from './pages/Requests'
import About from './pages/About'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

const P = ({ children }) => <PageTransition>{children}</PageTransition>

export default function App() {
  const location = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Navbar />
              <Routes location={location} key={location.pathname}>
          <Route path="/" element={<P><Home /></P>} />
          <Route path="/fleet" element={<P><Fleet /></P>} />
          <Route path="/cars/:id" element={<P><CarDetail /></P>} />
          <Route path="/booking" element={<P><Booking /></P>} />
          <Route path="/requests" element={<P><Requests /></P>} />
          <Route path="/about" element={<P><About /></P>} />
          <Route path="/contact" element={<P><Contact /></P>} />
          <Route path="/impressum" element={<P><Legal kind="impressum" /></P>} />
          <Route path="/datenschutz" element={<P><Legal kind="datenschutz" /></P>} />
          <Route path="*" element={<P><NotFound /></P>} />
        </Routes>
      <Footer />
      <CookieNotice />
    </MotionConfig>
  )
}
