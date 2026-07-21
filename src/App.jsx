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

export default function App() {
  return (
    <>
      <ScrollToTop />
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
