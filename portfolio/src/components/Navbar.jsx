import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Resume } from './Common.jsx'
const ids = ['home','about','skills','projects','experience','certifications','education','contact']
export default function Navbar() {
  const [open, setOpen] = useState(false), [active, setActive] = useState('home')
  useEffect(() => {
    const on = () => {
      const end = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      setActive(end ? 'contact' : ids.filter(i => document.getElementById(i)?.getBoundingClientRect().top < 160).pop() || 'home')
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return <header><nav>
    <a href="#home" className="logo">SS</a>
    <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    <div className={open ? 'links open' : 'links'}>
      {ids.map(i => <a key={i} href={`#${i}`} className={active === i ? 'on' : ''} onClick={() => setOpen(false)}>{i[0].toUpperCase() + i.slice(1)}</a>)}
      <Resume/></div></nav></header>
}
