import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Conditions from './components/Conditions'
import ClinicInfo from './components/ClinicInfo'
import Testimonials from './components/Testimonials'
import CTABanner from './components/CTABanner'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SameDayVisit from './pages/SameDayVisit'
import AnnualVisit from './pages/AnnualVisit'
import WomensCare from './pages/WomensCare'
import PreventiveCare from './pages/PreventiveCare'
import Diabetes from './pages/Diabetes'
import Hypertension from './pages/Hypertension'
import HeartDisease from './pages/HeartDisease'
import Cholesterol from './pages/Cholesterol'
import CovidFluTesting from './pages/CovidFluTesting'
import ChronicCare from './pages/ChronicCare'
import GeriatricCare from './pages/GeriatricCare'
import Thyroid from './pages/Thyroid'
import WeightLoss from './pages/WeightLoss'
import Arthritis from './pages/Arthritis'
import Medicare from './pages/Medicare'
import MedicareAdvantage from './pages/MedicareAdvantage'

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Conditions />
      <ClinicInfo />
      <Testimonials />
      <CTABanner />
      <Contact />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-b from-white via-blue-50/30 to-white text-gray-800">
        <TopBar />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/same-day-visit" element={<SameDayVisit />} />
          <Route path="/services/annual-visit" element={<AnnualVisit />} />
          <Route path="/services/womens-care" element={<WomensCare />} />
          <Route path="/services/preventive-care" element={<PreventiveCare />} />
          <Route path="/services/diabetes" element={<Diabetes />} />
          <Route path="/services/hypertension" element={<Hypertension />} />
          <Route path="/services/heart-disease" element={<HeartDisease />} />
          <Route path="/services/cholesterol" element={<Cholesterol />} />
          <Route path="/services/covid-flu-testing" element={<CovidFluTesting />} />
          <Route path="/services/chronic-care" element={<ChronicCare />} />
          <Route path="/services/geriatric-care" element={<GeriatricCare />} />
          <Route path="/services/thyroid" element={<Thyroid />} />
          <Route path="/services/weight-loss" element={<WeightLoss />} />
          <Route path="/services/arthritis" element={<Arthritis />} />
          <Route path="/services/medicare" element={<Medicare />} />
          <Route path="/services/medicare-advantage" element={<MedicareAdvantage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
