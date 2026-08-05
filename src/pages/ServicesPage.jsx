import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ServicesAccordion from '../components/ServicesAccordion.jsx'
import './ServicesPage.css'

const STEPS = [
  ['Descubrimiento y estrategia', 'Entendemos tu negocio, audiencia y oportunidades antes de tomar una decisión.', 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80'],
  ['Planeación y exploración', 'Convertimos los hallazgos en una ruta clara, medible y alineada con tus objetivos.', 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80'],
  ['Diseño y desarrollo', 'Damos forma a soluciones útiles, memorables y listas para llevar a la acción.', 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80'],
]

export default function ServicesPage() {
  return <><Navbar /><main className="services-page">
    <section className="services-page__hero"><motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}><span className="eyebrow">Servicios Fokus</span><h1>Ideas claras.<br />Impacto medible.</h1><p>Un equipo para construir el próximo salto de tu marca.</p></motion.div></section>
    <div className="services-page__main-list"><ServicesAccordion /></div>
    <section className="services-page__process container"><div className="services-page__intro"><span className="eyebrow">Proceso de trabajo</span><h2>Nuestro proceso<br />en acción.</h2><p>Combinamos creatividad, estrategia y tecnología para hacer que las buenas ideas avancen.</p><Link to="/contactanos">Agenda una consulta ↗</Link></div><div className="services-page__steps">{STEPS.map(([title,text,img]) => <motion.article key={title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><h3>{title}</h3><p>{text}</p><img src={img} alt="" loading="lazy" /></motion.article>)}</div></section>
  </main><Footer /></>
}
