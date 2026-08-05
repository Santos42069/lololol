import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import './ScrollSplitImage.css'

const TEXT = 'Investigación, estrategia, creatividad y datos: cuatro piezas que solo funcionan cuando encajan.'

export default function ScrollSplitImage() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'start 15%'] })
  const words = TEXT.split(' ')
  return <section className="split" ref={ref}><div className="container split__content"><span className="eyebrow">Nuestro método</span><p>{words.map((word, index) => <Word key={`${word}-${index}`} word={word} index={index} total={words.length} progress={scrollYProgress} />)}</p></div></section>
}

function Word({ word, index, total, progress }) {
  const start = index / total
  const end = start + 1 / total
  const color = useTransform(progress, [start, end], ['#7f9b90', '#ffffff'])
  return <motion.span className="split__word" style={{ color }}>{word}</motion.span>
}
