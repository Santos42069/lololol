import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { PROJECTS } from '../data/projects.js'
import { PACKAGES } from '../data/packages.js'
import './DetailPages.css'

const GALLERY = ['https://picsum.photos/id/1015/1800/760','https://picsum.photos/id/1011/800/900','https://picsum.photos/id/1016/1200/900']
export default function ProjectDetailPage() {
  const { projectId } = useParams(); const project = PACKAGES.find((item) => item.id === projectId) || PROJECTS.find((item) => item.id === projectId) || PACKAGES[0]
  return <><Navbar /><main className="detail">
    <header className="detail__hero"><span className="eyebrow">Paquete Fokus</span><h1>{project.title}</h1><p>{project.desc}</p><span className="detail__crumb">Inicio — Paquetes — {project.title}</span></header>
    <section className="detail__cover"><img src={project.img || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=80'} alt={project.title} /></section>
    <section className="detail__story container"><div className="detail__reel"><div><span>FOKUS MOTION REEL</span><b>▶</b></div></div><h2>Una dirección clara para crear una experiencia que se siente y funciona.</h2><div className="detail__gallery">{GALLERY.slice(1).map((img) => <img src={img} alt="Exploración visual del proyecto" key={img} />)}</div><div className="detail__brief"><aside><h3>Brief del proyecto</h3><p>Cliente <b>Fokus partner</b></p><p>Tipo <b>{project.tags[0]}</b></p><p>Duración <b>6 semanas</b></p><p>Rol <b>Estrategia + diseño</b></p></aside><article><h3>Resumen del proyecto</h3><p>Partimos de una visión ambiciosa y la convertimos en un sistema digital claro, expresivo y fácil de usar. Cada decisión está pensada para que la marca conecte con su audiencia y avance hacia resultados concretos.</p><p>El resultado combina identidad, contenido y una experiencia de producto preparada para crecer.</p></article></div></section>
    <section className="detail__more container"><h2>Otros paquetes</h2>{PACKAGES.filter((item) => item.id !== project.id).slice(0,2).map((item) => <Link to={`/proyectos/${item.id}`} key={item.id}><img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=80" alt={item.title}/><h3>{item.title}</h3><p>{item.desc}</p></Link>)}</section>
  </main><Footer /></>
}
