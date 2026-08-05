import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { SERVICES } from '../data/services.js'
import './DetailPages.css'

export default function ServiceDetailPage() {
  const { serviceId } = useParams()
  const service = SERVICES.find((item) => item.code.toLowerCase() === serviceId) || SERVICES[0]
  const includes = ['Diagnóstico y dirección', 'Sistema visual o digital', 'Experiencia responsive', 'Optimización continua', 'Acompañamiento experto']
  return <><Navbar /><main className="detail">
    <header className="detail__hero"><span className="eyebrow">Servicio Fokus</span><h1>{service.title}</h1><p>{service.desc}</p><span className="detail__crumb">Inicio — Servicios — {service.title}</span></header>
    <section className="detail__cover"><img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=80" alt={service.title}/></section>
    <section className="detail__story container"><div className="detail__pills"><span>Estrategia</span><span>Personalizado</span><span>Escalable</span><span>Medible</span></div><div className="detail__service-copy"><article><h2>Una solución diseñada para mover tu marca.</h2><p>Trabajamos en profundidad para convertir una intención de negocio en una experiencia que la gente entiende, recuerda y elige.</p><p>El proceso conecta pensamiento estratégico, una ejecución impecable y métricas que permiten tomar mejores decisiones.</p></article><aside><h3>Lo que incluye</h3><p className="detail__aside-intro">Un entregable práctico, acompañado y preparado para que tu inversión siga generando valor.</p>{includes.map((item) => <p key={item}>✓ {item}</p>)}</aside></div><div className="detail__gallery"><img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80" alt="Equipo planificando"/><img src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80" alt="Equipo trabajando"/></div></section>
  </main><Footer /></>
}
