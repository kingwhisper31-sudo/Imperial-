import logo from './logo.png'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Btn } from './ui'
const NAV: { label: string; to: string; kids?: { label: string; to: string }[] }[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Academics', to: '/academics', kids: [{ label: 'Academics', to: '/academics' }, { label: 'Academic Excellence', to: '/academic-excellence' }] },
  { label: 'Day & Boarding', to: '/day-and-boarding', kids: [{ label: 'Day & Boarding', to: '/day-and-boarding' }, { label: 'Student Life', to: '/student-life' }] },
  { label: 'Our Campuses', to: '/campuses', kids: [{ label: 'Both campuses', to: '/campuses' }, { label: 'Difficult Campus', to: '/campuses/difficult' }, { label: 'Alabata Campus', to: '/campuses/alabata' }] },
  { label: 'Admissions', to: '/admissions' },
  { label: 'News & Events', to: '/news', kids: [{ label: 'News & Events', to: '/news' }, { label: 'Gallery', to: '/gallery' }] },
  { label: 'Contact', to: '/contact' },
]
export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  const on = (n: typeof NAV[number]) => n.to === '/' ? pathname === '/' : pathname.startsWith(n.to) || !!n.kids?.some(k => pathname.startsWith(k.to))
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link to="/" className="brand" aria-label="Imperial International College home"><img src={logo} alt="Imperial International College logo" width="56" height="56" /></Link>
        <nav className={`nav ${open ? 'open' : ''}`} id="nav" aria-label="Main">
          <ul>{NAV.map(n => (
            <li key={n.label} className={n.kids ? 'has-kids' : ''}>
              <NavLink to={n.to} end={n.to === '/'} className={on(n) ? 'active' : ''}>{n.label}{n.kids && <span aria-hidden className="caret">▾</span>}</NavLink>
              {n.kids && <ul className="drop">{n.kids.map(k => <li key={k.to}><NavLink to={k.to} end>{k.label}</NavLink></li>)}</ul>}
            </li>))}
          </ul>
        </nav>
        <div className="bar-actions"><Btn to="/admissions" variant="red">Apply for Admission</Btn>
          <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}><span /><span /><span /></button></div>
      </div>
    </header>)
      }
