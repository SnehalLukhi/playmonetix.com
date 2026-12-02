import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Header from './layout/Header'
import Footer from './layout/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Career from './pages/Career'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Offer from './pages/Offer'
import Quote from './pages/Quote'
import ServiceDetail from './pages/ServiceDetail'
import CareerApply from './pages/CareerApply'
import SearchArbitrageQuote from './pages/SearchArbitrageQuote'
import SocialMediaMarketingQuote from './pages/SocialMediaMarketingQuote'
import MonetisationQuote from './pages/MonetisationQuote'
import NotFound from './pages/NotFound'

// Jump to the top on every route change (instant, so new pages never start mid-scroll)
const ScrollToTop = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    const root = document.documentElement
    const prev = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    root.style.scrollBehavior = prev
  }, [pathname])
  return null
}

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <div className="min-h-screen overflow-x-clip bg-white">
        <a href="#main" className="sr-only z-[100] rounded-full bg-primary-600 px-5 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/service/*" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/career/career-openings" element={<Career />} />
            <Route path="/career/apply" element={<CareerApply />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/offer" element={<Offer />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/searcharbitragesquote" element={<SearchArbitrageQuote />} />
            <Route path="/socialmediamarketingquote" element={<SocialMediaMarketingQuote />} />
            <Route path="/monetisationquote" element={<MonetisationQuote />} />
            <Route path="/service/:slug" element={<ServiceDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
