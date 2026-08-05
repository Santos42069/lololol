import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop.jsx'
import HomePage from './pages/HomePage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ComoTrabajamosPage from './pages/ComoTrabajamosPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import ServiceDetailPage from './pages/ServiceDetailPage.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'
import IntroSplash from './components/IntroSplash.jsx'

export default function App() {
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const syncTheme = () => document.body.classList.toggle('theme-light', media.matches)
    syncTheme()
    media.addEventListener('change', syncTheme)
    return () => media.removeEventListener('change', syncTheme)
  }, [])
  return (
    <>
      <ScrollToTop />
      <IntroSplash />
      <div className="theme-curtain" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <span key={i} />)}</div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contactanos" element={<ContactPage />} />
        <Route path="/sobre-fokus" element={<AboutPage />} />
        <Route path="/proyectos" element={<ProjectsPage />} />
        <Route path="/proyectos/:projectId" element={<ProjectDetailPage />} />
        <Route path="/servicios" element={<ServicesPage />} />
        <Route path="/servicios/:serviceId" element={<ServiceDetailPage />} />
        <Route path="/como-trabajamos" element={<ComoTrabajamosPage />} />
      </Routes>
    </>
  )
}
