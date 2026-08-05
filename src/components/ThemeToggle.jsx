import { useEffect, useState } from 'react'
import './ThemeToggle.css'

export default function ThemeToggle() {
  const [light, setLight] = useState(() => localStorage.getItem('fokus-theme') === 'light')

  useEffect(() => {
    document.body.classList.toggle('theme-light', light)
    localStorage.setItem('fokus-theme', light ? 'light' : 'dark')
  }, [light])

  const toggle = () => { document.body.classList.add('is-theme-changing'); setTimeout(() => setLight((value) => !value), 220); setTimeout(() => document.body.classList.remove('is-theme-changing'), 900) }
  return <button className="theme-toggle" onClick={toggle} aria-label="Cambiar tema">
    <span>{light ? '☼' : '◐'}</span><i>{light ? 'Claro' : 'Oscuro'}</i>
  </button>
}
