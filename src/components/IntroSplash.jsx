import { useEffect, useState } from 'react'
import logo from '../assets/fokus-logo.png'
import './IntroSplash.css'

export default function IntroSplash() {
  const [visible, setVisible] = useState(() => sessionStorage.getItem('fokus-intro') !== 'seen')
  useEffect(() => { if (!visible) return; const timer = setTimeout(() => { sessionStorage.setItem('fokus-intro', 'seen'); setVisible(false) }, 1850); return () => clearTimeout(timer) }, [visible])
  return visible ? <div className="intro-splash" aria-hidden="true"><img src={logo} alt=""/><span /></div> : null
}
