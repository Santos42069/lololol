import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { SERVICES } from '../data/services.js'
import './DetailPages.css'

export default function ServiceDetailPage() {
  const { serviceId } = useParams(); const service = SERVICES.find((item) => item.code.toLowerCase() === serviceId) || SERVICES[0]
  return <><Navbar /><main className="detail"><header className="detail__hero"><span className="eyebrow">Servicio Fokus</span><h1>{service.title}</h1><p>{service.desc}</p><span className="detail__crumb">Inicio — Servicios — {service.title}</span></header><section className="detail__cover"><img src={service.img} alt={service.title}/></section><section className="detail__story container"><div className="detail__pills"><span>Estrategia</span><span>Personalizado</span><span>Escalable</span><span>Medible</span></div><div className="detail__service-copy"><article><h2>Una solución diseñada para mover tu marca.</h2><p>Trabajamos en profundidad para convertir una intención de negocio en una experiencia que la gente entiende, recuerda y elige.</p><p>El proceso conecta pensamiento estratégico, una ejecución impecable y métricas que permiten tomar mejores decisiones.</p></article><aside><h3>Lo que incluye</h3>{['Diagnóstico y dirección', 'Sistema visual o digital', 'Experiencia responsive', 'Optimización continua', 'Acompañamiento experto'].map((item) => <p key={item}>✓ {item}</p>)}</aside></div><div className="detail__gallery"><img src="https://picsum.photos/id/180/900/900" alt=""/><img src="https://picsum.photos/id/201/1200/900" alt=""/></div></section></main><Footer /></>
}
