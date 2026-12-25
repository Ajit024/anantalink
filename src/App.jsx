import { BrowserRouter, Navigate, Routes, Route, StaticRouter, useLocation } from 'react-router'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Solutions from './pages/Solutions'
import About from './pages/About'
import Contact from './pages/Contact'
import Demo from './pages/Demo'
import SafeWard from './pages/SafeWard'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'
import RouteMetadata from './components/RouteMetadata'
import ScrollReveal from './components/ScrollReveal'

function PageTransition({ children }) {
  const { pathname } = useLocation()
  return <div key={pathname} className="page-enter">{children}</div>
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export function SiteContent() {
  return (
    <>
      <ScrollToTop />
      <RouteMetadata />
      <Navbar />
      {
        /* Main content routes */
      }

      <ScrollReveal />
      <PageTransition>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/experience" element={<Navigate to="/demo" replace />} />
        <Route path="/safeward" element={<SafeWard />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </PageTransition>
      <Footer />
    </>
  )
}

export { StaticRouter }

export default function App() {
  return <BrowserRouter><SiteContent /></BrowserRouter>
}
