import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { SERVICES } from '../data/services.js'
import './ServicesPage.css'

const STEPS = [
  ['01', 'Descubrimiento y estrategia', 'Entendemos tu negocio, audiencia y oportunidades antes de tomar una decisión.', 'https://picsum.photos/id/180/900/520'],
  ['02', 'Planeación y exploración', 'Convertimos los hallazgos en una ruta clara, medible y alineada con tus objetivos.', 'https://picsum.photos/id/119/900/520'],
  ['03', 'Diseño y desarrollo', 'Damos forma a soluciones útiles, memorables y listas para llevar a la acción.', 'https://picsum.photos/id/201/900/520'],
]

export default function ServicesPage() {
  return <><Navbar /><main className="services-page">
    <section className="services-page__hero"><motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}><span className="eyebrow">Servicios Fokus</span><h1>Ideas claras.<br />Impacto medible.</h1><p>Un equipo para construir el próximo salto de tu marca.</p></motion.div></section>
    <section className="services-page__list container"><span className="eyebrow">Cómo trabajamos</span>{SERVICES.map((service, index) => <Link className="services-page__service" to={`/servicios/${service.code.toLowerCase()}`} key={service.code}><span>#{`0${index + 1}`}</span><h2>{service.title}</h2><b>↗</b></Link>)}</section>
    <section className="services-page__process container"><div className="services-page__intro"><span className="eyebrow">Proceso de trabajo</span><h2>Nuestro proceso<br />en acción.</h2><p>Combinamos creatividad, estrategia y tecnología para hacer que las buenas ideas avancen.</p><Link to="/contactanos">Agenda una consulta ↗</Link></div><div className="services-page__steps">{STEPS.map(([num,title,text,img]) => <motion.article key={num} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><h3><span>{num}</span>{title}</h3><p>{text}</p><img src={img} alt="" loading="lazy" /></motion.article>)}</div></section>
  </main><Footer /></>
}
