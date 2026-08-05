import { TESTIMONIALS } from '../data/testimonials.js'
import './Testimonials.css'

export default function Testimonials() {
  return <section className="test"><div className="container test__content">
    <span className="eyebrow">Lo que dicen nuestros clientes</span>
    <h2 className="test__word">Testimonios</h2>
    <div className="test__grid">{TESTIMONIALS.map((t) => <article className="test__card" key={t.name}>
      <img className="test__avatar" src={t.avatar} alt={t.name} loading="lazy" />
      <p className="test__quote">{t.quote}</p>
      <div className="test__footer"><div><p className="test__name">{t.name}</p><p className="test__role">{t.role}</p></div><span className="test__brand">{t.brand}</span></div>
    </article>)}</div>
  </div></section>
}
