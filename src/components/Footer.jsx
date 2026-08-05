import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'
import './Footer.css'

const USEFUL = [
  { label: 'Nosotros', href: '/sobre-fokus' },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Paquetes', href: '/proyectos' },
  { label: 'Contacto', href: '/contactanos' },
]

const PAGES = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Testimonios', href: '#cta' },
]

const SOCIAL = [
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Behance', href: '#' },
  { label: 'X / Twitter', href: '#' },
]

export default function Footer() {
  return (
    <footer className="foot">
      <div className="container foot__top">
        <Reveal className="foot__contact">
          <p className="foot__logo">fokus</p>
          <a href="mailto:hola@fokus.agency">contact@letsfokus.com</a>
          <a href="tel:+573001234567">+57 316 2911 187</a>
          <p>Calle 47 #7-35, Bogotá, Colombia</p>
        </Reveal>

        <div className="foot__cols">
          <Reveal delay={0.05} className="foot__col">
            <span>Enlaces útiles</span>
            {USEFUL.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="foot__col">
            <span>Páginas</span>
            {PAGES.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="foot__col">
            <span>Redes</span>
            {SOCIAL.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </Reveal>
        </div>
      </div>

      <div className="container foot__bottom">
        <p>© {new Date().getFullYear()} fokus. Todos los derechos reservados.</p>
        <p>
          <Link to="/contactanos" className="foot__bottom-link">
            Unirse a Fokus
          </Link>
        </p>
      </div>
    </footer>
  )
}
