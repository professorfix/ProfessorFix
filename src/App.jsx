import { useEffect, useMemo, useState } from 'react'
import {
  FloatingWhatsApp,
  Footer,
  Header,
  Toast,
} from './components/Layout'
import { pricing } from './data/siteData'
import { BookingPage } from './pages/BookingPage'
import { ContactPage } from './pages/ContactPage'
import {
  AdminDashboard,
  CustomerDashboard,
  TechnicianPanel,
} from './pages/DashboardPages'
import { HomePage } from './pages/HomePage'
import { PricingPage } from './pages/PricingPage'
import { ServicesPage } from './pages/ServicesPage'
import './App.css'

function App() {
  const [page, setPage] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [toast, setToast] = useState('')
  const [activePrice, setActivePrice] = useState('AC')
  const [query, setQuery] = useState('')
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (nextPage) => {
    setPage(nextPage)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showToast = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 3200)
  }

  const filteredPrices = useMemo(() => {
    const items = pricing[activePrice]
    return items.filter(([name]) => name.toLowerCase().includes(query.toLowerCase()))
  }, [activePrice, query])

  const pageContent = {
    home: (
      <HomePage
        goTo={goTo}
        showToast={showToast}
        openFaq={openFaq}
        setOpenFaq={setOpenFaq}
      />
    ),
    services: <ServicesPage goTo={goTo} />,
    pricing: (
      <PricingPage
        activePrice={activePrice}
        setActivePrice={setActivePrice}
        query={query}
        setQuery={setQuery}
        filteredPrices={filteredPrices}
      />
    ),
    booking: <BookingPage showToast={showToast} />,
    dashboard: <CustomerDashboard showToast={showToast} />,
    technician: <TechnicianPanel />,
    admin: <AdminDashboard />,
    contact: <ContactPage showToast={showToast} />,
  }[page]

  return (
    <div className="min-h-screen bg-[#E7F0FA] text-[#0D2440]">
      <Header
        page={page}
        scrolled={scrolled}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        goTo={goTo}
      />
      <main>{pageContent}</main>
      <FloatingWhatsApp />
      <Toast message={toast} />
      <Footer goTo={goTo} />
    </div>
  )
}

export default App
