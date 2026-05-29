import {
  AboutSection,
  BookingPreview,
  ContactSection,
  EstimateSection,
  FaqSection,
  HeroSection,
  HowItWorks,
  ServicesSection,
  Testimonials,
  WhySection,
} from '../components/HomeSections'

export function HomePage({ goTo, showToast, openFaq, setOpenFaq }) {
  return (
    <>
      <HeroSection goTo={goTo} />
      <ServicesSection />
      <WhySection />
      <AboutSection />
      <HowItWorks />
      <EstimateSection goTo={goTo} />
      <Testimonials />
      <BookingPreview showToast={showToast} />
      <FaqSection openFaq={openFaq} setOpenFaq={setOpenFaq} />
      <ContactSection showToast={showToast} />
    </>
  )
}
