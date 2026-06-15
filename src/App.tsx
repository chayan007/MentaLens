import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AmbientGlass } from '@/components/AmbientGlass'
import { BackToTop } from '@/components/BackToTop'
import { BookSessionModal } from '@/components/BookSessionModal'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { ScrollProgress } from '@/components/ScrollProgress'
import { BookSessionProvider } from '@/context/BookSessionContext'
import { Academy } from '@/pages/Academy'
import { FAQ } from '@/pages/FAQ'
import { Home } from '@/pages/Home'
import { Join } from '@/pages/Join'
import { Methodology } from '@/pages/Methodology'
import { Pricing } from '@/pages/Pricing'
import { Privacy } from '@/pages/Privacy'
import { Terms } from '@/pages/Terms'
import { Therapy } from '@/pages/Therapy'

export default function App() {
  const location = useLocation()

  return (
    <BookSessionProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-brand-bg transition-colors duration-500 dark:bg-brand-dark-bg">
        <AmbientGlass />
        <div className="relative z-10">
          <ScrollProgress />
          <Navbar />
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/therapy" element={<Therapy />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/methodology" element={<Methodology />} />
              <Route path="/join" element={<Join />} />
              <Route path="/academy" element={<Academy />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
            </Routes>
          </AnimatePresence>
          <Footer />
          <BackToTop />
        </div>
        <BookSessionModal />
      </div>
    </BookSessionProvider>
  )
}
