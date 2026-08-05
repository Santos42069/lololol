import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { PACKAGES } from '../data/packages.js'
import './ProjectsPage.css'

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="portfolio">
        <section className="portfolio__hero">
          <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=2200&q=85" alt="Panel de resultados de marketing digital" />
          <div className="portfolio__hero-shade" />
          <motion.div className="portfolio__hero-content" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <span className="eyebrow">Soluciones Fokus</span>
            <h1>Paquetes para impulsar tu presencia digital.</h1>
            <p>Elige una base clara para tu web, posicionamiento y contenido.</p>
          </motion.div>
        </section>

        <section className="package-list" aria-label="Paquetes disponibles">
          {PACKAGES.map((pkg, index) => <motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*.05}} key={pkg.id}><Link to={`/proyectos/${pkg.id}`} className="package-card"><span className="package-card__number">#{`0${index+1}`}</span><div><div className="portfolio__tags">{pkg.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><h2>{pkg.title}</h2><p>{pkg.desc}</p></div><div className="package-card__prices"><small>Inversión inicial</small><strong>{pkg.price}</strong><small>Mantenimiento mensual</small><b>{pkg.maintenance}</b></div><i>↗</i></Link></motion.div>)}
        </section>
      </main>
      <Footer />
    </>
  )
}
